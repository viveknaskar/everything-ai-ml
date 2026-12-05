"use client";

import { useEffect, useState } from "react";

// Served by the Cloudflare Worker in worker/index.js. Both deployments (the
// custom domain and GitHub Pages) use this one URL so they share a count.
const VIEWS_API = "https://everythingaiml.thedeveloperstory.com/api/views";
const SESSION_KEY = "eaim-visit-counted";

/**
 * Site-wide visit count. A browser tab counts once per session, so refreshes
 * and in-site navigation don't inflate the number; local dev only reads it.
 * Renders nothing until the count arrives, or if the API can't be reached.
 */
export default function PageViews() {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
    let shouldCount = false;
    try {
      shouldCount = !isLocal && !sessionStorage.getItem(SESSION_KEY);
    } catch {
      // sessionStorage blocked (private mode, strict settings): just read.
    }

    // Locally, read from the Worker running under `wrangler dev` instead.
    fetch(isLocal ? "/api/views" : VIEWS_API, { method: shouldCount ? "POST" : "GET" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { views: number }) => {
        if (shouldCount) {
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {}
        }
        setViews(data.views);
      })
      .catch(() => {});
  }, []);

  if (views === null) return null;
  return (
    <>
      {" · "}
      <strong style={{ color: "var(--text-secondary)" }}>{views.toLocaleString()}</strong> page visits
    </>
  );
}
