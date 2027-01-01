import { describe, expect, it } from "vitest";
import { decide } from "../scripts/wait-for-ci.mjs";

const ok = { status: "completed", conclusion: "success" };
const running = { status: "in_progress", conclusion: "" };
const failed = { status: "completed", conclusion: "failure" };
const MIN = 60_000;

describe("wait-for-ci decide", () => {
  it("waits for runs to appear, then reports that there are none", () => {
    expect(decide([], 0)).toBe("wait");
    expect(decide([], MIN)).toBe("none");
  });

  it("passes only when every run has finished", () => {
    expect(decide([ok, running], MIN)).toBe("wait");
    expect(decide([ok, { status: "completed", conclusion: "skipped" }], MIN)).toBe("pass");
  });

  it("fails as soon as one run fails or is cancelled", () => {
    expect(decide([failed, running], MIN)).toBe("fail");
    expect(decide([ok, { status: "completed", conclusion: "cancelled" }], MIN)).toBe("fail");
  });

  it("gives up on a run that never finishes", () => {
    expect(decide([running], 9 * MIN)).toBe("timeout");
  });
});
