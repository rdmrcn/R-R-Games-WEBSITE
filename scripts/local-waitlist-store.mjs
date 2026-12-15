#!/usr/bin/env node
/**
 * Local-only PostgREST stand-in for waitlist verification.
 * Persists to .data/waitlist-dev.json. Never used by the Vercel production app.
 */
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";

const HOST = "127.0.0.1";
const PORT = Number(process.env.LOCAL_WAITLIST_PORT || 54329);
const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "waitlist-dev.json");

async function loadRows() {
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveRows(rows) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(rows, null, 2));
}

function parseFilters(url) {
  const filters = {};
  for (const [key, value] of url.searchParams.entries()) {
    if (key === "select" || key === "order" || key === "limit" || key === "offset") {
      continue;
    }
    const match = /^eq\.(.*)$/.exec(value);
    if (match) filters[key] = decodeURIComponent(match[1]);
  }
  return filters;
}

function applySelect(row, select) {
  if (!select || select === "*") return row;
  const fields = select.split(",").map((field) => field.trim());
  const projected = {};
  for (const field of fields) projected[field] = row[field];
  return projected;
}

function matches(row, filters) {
  return Object.entries(filters).every(([key, value]) => String(row[key]) === value);
}

function send(res, status, body, headers = {}) {
  const payload = body === undefined ? "" : JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json",
    ...headers,
  });
  res.end(payload);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${HOST}:${PORT}`);
  if (!url.pathname.startsWith("/rest/v1/waitlist_subscribers")) {
    send(res, 404, { message: "not found" });
    return;
  }

  const rows = await loadRows();
  const filters = parseFilters(url);
  const select = url.searchParams.get("select");
  const wantsObject = (req.headers.accept || "").includes(
    "application/vnd.pgrst.object+json"
  );

  if (req.method === "GET") {
    let matched = rows.filter((row) => matches(row, filters));
    const order = url.searchParams.get("order");
    if (order?.startsWith("registered_at.")) {
      const desc = order.includes(".desc");
      matched = [...matched].sort((a, b) =>
        desc
          ? String(b.registered_at).localeCompare(String(a.registered_at))
          : String(a.registered_at).localeCompare(String(b.registered_at))
      );
    }
    const offset = Number(req.headers.range?.split("-")[0] || url.searchParams.get("offset") || 0);
    const rangeHeader = req.headers.range;
    if (rangeHeader) {
      const [startRaw, endRaw] = rangeHeader.split("-");
      const start = Number(startRaw || 0);
      const end = Number(endRaw || matched.length - 1);
      matched = matched.slice(start, end + 1);
    } else if (offset) {
      matched = matched.slice(offset);
    }

    const projected = matched.map((row) => applySelect(row, select));
    if (wantsObject) {
      if (projected.length === 0) {
        send(res, 406, { message: "JSON object requested, multiple (or no) rows returned" });
        return;
      }
      send(res, 200, projected[0]);
      return;
    }
    send(res, 200, projected);
    return;
  }

  if (req.method === "POST") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
    const records = Array.isArray(body) ? body : [body];
    const inserted = [];
    for (const record of records) {
      const email = String(record.email || "").trim();
      const emailNormalized = email.toLowerCase();
      const gameSlug = record.game_slug || "backrooms-lost-in-time";
      if (
        rows.some(
          (row) =>
            row.game_slug === gameSlug && row.email_normalized === emailNormalized
        )
      ) {
        send(res, 409, { code: "23505", message: "duplicate key value" });
        return;
      }
      const now = new Date().toISOString();
      const row = {
        id: randomUUID(),
        email,
        email_normalized: emailNormalized,
        game_slug: gameSlug,
        source_form: record.source_form || "early_access_notify",
        registered_at: record.registered_at || now,
        consent_given: record.consent_given === true,
        consent_at: record.consent_at || now,
        consent_version: record.consent_version || "v1",
        confirmation_status: record.confirmation_status || "pending",
        unsubscribe_token: randomUUID(),
        unsubscribed_at: null,
        source_ip_hash: record.source_ip_hash || null,
      };
      rows.push(row);
      inserted.push(row);
    }
    await saveRows(rows);
    send(res, 201, inserted);
    return;
  }

  if (req.method === "PATCH") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const patch = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
    let updated = 0;
    for (const row of rows) {
      if (!matches(row, filters)) continue;
      Object.assign(row, patch);
      updated += 1;
    }
    await saveRows(rows);
    send(res, 200, { updated });
    return;
  }

  send(res, 405, { message: "method not allowed" });
});

server.listen(PORT, HOST, () => {
  console.log(`local waitlist store http://${HOST}:${PORT}`);
});
