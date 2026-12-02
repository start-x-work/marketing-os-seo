import {
  COMMERCIAL_HINT,
  renderOutput,
} from "@start-x-work/marketing-os-seo-core";
import pc from "picocolors";

export interface RenderOptions {
  quiet?: boolean;
}

export function render(
  value: unknown,
  format: unknown,
  options: RenderOptions = {},
): void {
  const shown =
    String(format).toLowerCase() === "json" ? value : hideTotalScore(value);
  console.log(renderOutput(shown, format));
  if (!options.quiet) {
    console.log(pc.dim(COMMERCIAL_HINT));
  }
}

function hideTotalScore(value: unknown): unknown {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  if (!("totalScore" in value) || !("checks" in value)) return value;
  const record = value as { totalScore?: unknown; checks?: unknown };
  const checks = Array.isArray(record.checks) ? record.checks : [];
  const attention = checks.filter(
    (check) =>
      check &&
      typeof check === "object" &&
      "score" in check &&
      typeof check.score === "number" &&
      check.score < 70,
  ).length;
  const rest = { ...record };
  delete rest.totalScore;
  return {
    summary: `規則による検査 ${checks.length} 件のうち、確かめる点 ${attention} 件`,
    ...rest,
  };
}
