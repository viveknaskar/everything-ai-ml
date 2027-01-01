import { describe, expect, it } from "vitest";
import { classify, collectLinks, renderReport, requestUrl } from "../scripts/check-links.mjs";

const URL_ = "https://site.test/docs/page";

describe("classify", () => {
  it("calls only missing pages and missing domains dead", () => {
    expect(classify(URL_, { status: 404 }).kind).toBe("dead");
    expect(classify(URL_, { status: 410 }).kind).toBe("dead");
    expect(classify(URL_, { error: "ENOTFOUND" }).kind).toBe("dead");
  });

  it("does not call blocked, failing or slow sites dead", () => {
    for (const status of [401, 403, 429, 500, 503, 999]) expect(classify(URL_, { status }).kind, `${status}`).toBe("unchecked");
    expect(classify(URL_, { error: "TimeoutError" }).kind).toBe("unchecked");
  });

  it("flags deep links that land on a home page", () => {
    expect(classify(URL_, { status: 200, finalUrl: "https://other.test/" }).kind).toBe("moved");
    expect(classify(URL_, { status: 200, finalUrl: "https://site.test/en/" }).kind).toBe("moved");
  });

  it("accepts ordinary redirects and home page links", () => {
    expect(classify(URL_, { status: 200, finalUrl: "https://site.test/docs/new" }).kind).toBe("ok");
    expect(classify("https://site.test/", { status: 200, finalUrl: "https://www.site.test/" }).kind).toBe("ok");
    expect(classify("https://x.github.io/docs/", { status: 200, finalUrl: "https://docs.test/" }).kind).toBe("ok");
  });
});

describe("requestUrl", () => {
  it("checks videos and playlists through oEmbed, and leaves other links alone", () => {
    expect(requestUrl("https://www.youtube.com/watch?v=abc")).toContain("/oembed?");
    expect(requestUrl("https://youtu.be/abc")).toContain("/oembed?");
    expect(requestUrl("https://www.youtube.com/playlist?list=abc")).toContain("/oembed?");
    expect(requestUrl("https://www.youtube.com/@channel")).toBe("https://www.youtube.com/@channel");
    expect(requestUrl(URL_)).toBe(URL_);
  });
});

describe("report", () => {
  it("lists a shared link once, with each of its sections", () => {
    const r = { title: "T", url: URL_ };
    const links = collectLinks([
      { id: "a", title: "A", resources: [r] },
      { id: "b", title: "B", subsections: [{ heading: "h", resources: [r] }] },
    ]);
    expect(links).toEqual([{ url: URL_, title: "T", sections: ["A", "B"] }]);
    expect(renderReport([{ ...links[0], kind: "dead", why: "HTTP 404" }])).toContain(`- [T](${URL_}) (A, B): HTTP 404`);
  });
});
