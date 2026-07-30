import type { Trend } from "./data";
import { platform } from "./fgfPlatform";
import { feasibilityScore } from "./feasibilityData";

export interface ProductIdea {
  name: string;
  emoji: string;
  desc: string;
  tag: string;
  /** FGF platform key — resolves against PLATFORMS in fgfPlatform.ts. */
  platform: string;
  /** Base recipe plus the trend-driven additions, for display. */
  ingredients: string[];
  /** Just the trend-driven additions — these drive the cost and supply deltas. */
  added: string[];
  /** The trend flavour this concept is built around. */
  flavour: string;
  /** 0-10 match between this format and the trend it came from. */
  trendFit: number;
}

/** How a non-core format reads on a product card. */
const FORMAT_TAG: Record<string, string> = {
  cruffin: "Adjacent format",
  "filled-donut": "Line retrofit",
  kouign: "Adjacent format",
  "stuffed-naan": "Line retrofit",
  babka: "Manual finish",
  "layer-bar": "Greenfield line",
  "cookie-cube": "Greenfield line",
  bao: "New oven tech",
};

function make(platformKey: string, flavour: string, trendFit: number): ProductIdea {
  const p = platform(platformKey);
  const added = [flavour];
  return {
    name: `${flavour} ${p.name}`,
    emoji: p.emoji,
    desc: `A ${p.name.toLowerCase()} with ${flavour.toLowerCase()} ${p.suffix}.`,
    tag: p.core ? "Current line" : (FORMAT_TAG[p.key] ?? "New format"),
    platform: p.key,
    ingredients: [...p.base, flavour],
    added,
    flavour,
    trendFit,
  };
}

const byScoreDesc = (a: ProductIdea, b: ProductIdea) => feasibilityScore(b) - feasibilityScore(a);

/**
 * Walk platforms and flavours together, skipping any flavour that names the
 * platform itself — otherwise a trend carrying "Brioche" as a flavour produces
 * "Brioche Brioche".
 */
function pair(keys: string[], flavours: string[], startAt: number): [string, string][] {
  const out: [string, string][] = [];
  let fi = startAt;
  for (const key of keys) {
    const name = platform(key).name.toLowerCase();
    for (let tries = 0; tries < flavours.length; tries++) {
      if (flavours[fi % flavours.length].toLowerCase() !== name) break;
      fi++;
    }
    out.push([key, flavours[fi % flavours.length]]);
    fi++;
  }
  return out;
}

/**
 * Apply the trend to platforms FGF already runs.
 *
 * Both `trend.platforms` and `trend.flavours` are ordered best-fit first, so
 * pairing them by index gives the honest spread: the lead platform gets the
 * lowest-friction flavour, and the marginal pairings surface real constraints.
 */
export function buildExtensions(trend: Trend): ProductIdea[] {
  return pair(trend.platforms, trend.flavours, 0)
    .map(([key, flavour], i) => make(key, flavour, Math.max(6, 10 - i)))
    .sort(byScoreDesc);
}

/** Adjacent and net-new formats — everything here needs tooling or capex. */
export function buildInnovations(trend: Trend): ProductIdea[] {
  return pair(trend.newFormats, trend.flavours, trend.platforms.length)
    .map(([key, flavour], i) => make(key, flavour, Math.max(5, 8 - i)))
    .sort(byScoreDesc);
}
