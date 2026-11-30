import { describe, expect, it } from "vitest";
import { formatSource, getSource } from "@/data/source";
import { sections } from "@/data/resources";

describe("getSource", () => {
  it.each([
    ["https://www.youtube.com/watch?v=LPZh9BOjkQs", "youtube.com · Video"],
    ["https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", "youtube.com · Playlist"],
    ["https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQ", "youtube.com · Playlist"],
    ["https://github.com/openai/whisper", "github.com · Repo"],
    ["https://arxiv.org/abs/2406.06608", "arxiv.org · Paper"],
    ["https://www.coursera.org/learn/machine-learning", "coursera.org · Course"],
    ["https://huggingface.co/learn/agents-course/en/unit0/introduction", "huggingface.co · Course"],
    ["https://docs.n8n.io/changelog", "docs.n8n.io · Docs"],
    ["https://learn.datalumina.com/docs/local-chat", "learn.datalumina.com · Docs"],
    ["https://discord.com/invite/hugging-face-879548962464493619", "discord.com · Community"],
    ["https://hapgood.us/2019/06/19/sift-the-four-moves/", "hapgood.us"],
  ])("labels %s as %s", (url, label) => {
    expect(formatSource(url)).toBe(label);
  });

  it("strips www. and never throws on a bad url", () => {
    expect(getSource("https://www.kaggle.com/learn").site).toBe("kaggle.com");
    expect(getSource("not a url").site).toBe("not a url");
  });

  it("gives every catalogue resource a non-empty site", () => {
    for (const s of sections)
      for (const r of [...(s.resources ?? []), ...(s.subsections ?? []).flatMap((x) => x.resources)])
        expect(getSource(r.url).site, r.url).not.toBe("");
  });
});
