// Cloudflare Worker for everythingaiml.thedeveloperstory.com.
//
// Static files in ./out are served straight from Workers Static Assets; this
// script only runs for /api/* (see run_worker_first in wrangler.jsonc).
//
//   GET  /api/views  -> { "views": n }        read the site-wide visit count
//   POST /api/views  -> { "views": n + 1 }    count one visit
//
// The count lives in a single SQLite-backed Durable Object, so concurrent
// increments never lose updates (a KV read-modify-write would). One object is
// plenty for a page-visit counter: each increment is a single tiny SQL write.
//
// Both deployments (this domain and the GitHub Pages copy) report here, so
// CORS allows reads from anywhere and counts only from the site's own origins.
import { DurableObject } from "cloudflare:workers";

const ALLOWED_ORIGINS = new Set([
  "https://everythingaiml.thedeveloperstory.com",
  "https://viveknaskar.github.io",
]);

export class ViewCounter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(
        "CREATE TABLE IF NOT EXISTS counter (id INTEGER PRIMARY KEY CHECK (id = 1), views INTEGER NOT NULL)"
      );
      this.ctx.storage.sql.exec("INSERT OR IGNORE INTO counter (id, views) VALUES (1, 0)");
    });
  }

  get() {
    return this.ctx.storage.sql.exec("SELECT views FROM counter WHERE id = 1").one().views;
  }

  increment() {
    return this.ctx.storage.sql
      .exec("UPDATE counter SET views = views + 1 WHERE id = 1 RETURNING views")
      .one().views;
  }
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.has(origin) ? origin : "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/views") return env.ASSETS.fetch(request);

    const origin = request.headers.get("Origin") ?? "";
    const headers = { ...corsHeaders(origin), "Cache-Control": "no-store" };
    const counter = env.VIEW_COUNTER.getByName("site");

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method === "GET") return Response.json({ views: await counter.get() }, { headers });
    if (request.method === "POST") {
      if (!ALLOWED_ORIGINS.has(origin)) {
        return Response.json({ error: "forbidden origin" }, { status: 403, headers });
      }
      return Response.json({ views: await counter.increment() }, { headers });
    }
    return Response.json({ error: "method not allowed" }, { status: 405, headers });
  },
};
