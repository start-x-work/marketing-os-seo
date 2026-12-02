import { describe, expect, it } from "vitest";
import { GEO_AI_CRAWLER_BOTS } from "../geo/audit";
import { AI_CRAWLERS } from "./ai-crawlers";

/**
 * Names in the GEO list that are not the same string as a token in
 * data/ai-crawlers.ts. Recorded on 2026-12-02. A new name fails this test
 * until it is either added to the data list or written here with a source.
 */
const KNOWN_DIFFERENCES = ["Claude-Web", "bingbot", "meta-externalagent"];

describe("GEO crawler names", () => {
  it("only contains known differences from data/ai-crawlers.ts", () => {
    const tokens = new Set(AI_CRAWLERS.map((crawler) => crawler.token));
    const missing = GEO_AI_CRAWLER_BOTS.map((bot) => bot.id).filter(
      (id) => !tokens.has(id),
    );
    expect(missing).toEqual(KNOWN_DIFFERENCES);
  });
});
