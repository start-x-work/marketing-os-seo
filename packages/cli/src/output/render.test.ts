import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "./render";

describe("render", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders JSON output", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);
    render({ ok: true }, "json");
    expect(log).toHaveBeenCalledWith(JSON.stringify({ ok: true }, null, 2));
    expect(String(log.mock.calls[1]?.[0])).toContain("Marketing-OS");
  });

  it("suppresses the commercial footer with quiet", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);
    render({ ok: true }, "json", { quiet: true });
    expect(log).toHaveBeenCalledTimes(1);
  });

  it("hides totalScore outside JSON", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);
    render(
      {
        totalScore: 72,
        checks: [{ id: "a", score: 40 }],
      },
      "table",
      { quiet: true },
    );
    const text = String(log.mock.calls[0]?.[0]);
    expect(text).toContain("規則による検査 1 件のうち、確かめる点 1 件");
    expect(text).not.toContain("totalScore");
  });

  it("renders markdown output", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);
    render({ score: 90 }, "markdown");
    expect(log.mock.calls[0]?.[0]).toContain("### score");
  });
});
