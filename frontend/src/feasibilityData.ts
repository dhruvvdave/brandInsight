/**
 * Feasibility scoring.
 *
 * The six sections are unchanged. What changed is where the numbers come from:
 * each score is now derived from the FGF line a concept would run on
 * (fgfPlatform.ts) and the ingredients it needs (ingredientData.ts), instead of
 * a hash of the product name.
 *
 * Allergen risk folds into Food Safety; cold chain and distribution fold into
 * Shelf Life; line capacity and allergen segregation fold into Manufacturing.
 */

import { ALLERGEN_BURDEN, ALLERGEN_CONTROL, platform, type Allergen } from "./fgfPlatform";
import { ingredient, type Ingredient } from "./ingredientData";
import type { ProductIdea } from "./productData";

export type FeasKey =
  | "manufacturing"
  | "supply"
  | "cost"
  | "safety"
  | "brand"
  | "shelf";

export type Band = "high" | "med" | "low";

export interface FeasibilitySection {
  key: FeasKey;
  title: string;
  score: number; // 0-100
  band: Band;
  rating: string;
  summary: string;
  points: string[];
}

const META: Record<FeasKey, { title: string }> = {
  manufacturing: { title: "Manufacturing Feasibility" },
  supply: { title: "Supply Chain Feasibility" },
  cost: { title: "Cost Feasibility" },
  safety: { title: "Food Safety Feasibility" },
  brand: { title: "Brand Fit" },
  shelf: { title: "Shelf Life Feasibility" },
};

const RATING: Record<Band, string> = { high: "Strong", med: "Moderate", low: "Watch" };

const clamp = (n: number) => Math.max(8, Math.min(98, Math.round(n)));

function bandFor(score: number): Band {
  if (score >= 78) return "high";
  if (score >= 60) return "med";
  return "low";
}

/* ---------------------------------------------------------------- context --- */

type Row = { name: string; g: Ingredient };

interface Ctx {
  p: ReturnType<typeof platform>;
  item: ProductIdea;
  all: Row[];
  added: Row[];
  allergens: Allergen[];
  newAllergens: Allergen[];
  newBurden: number;
  peakAw: number;
  worstProcess: Row;
  avgProcess: number;
  dearest: Row;
  scarcest: Row;
  maxLead: number;
  unapproved: Row[];
  unstable: Row[];
  coldChain: Row[];
  frozenDays: number;
  thawedDays: number;
  bestStory: Row;
}

const minBy = <T,>(xs: T[], f: (x: T) => number) => xs.reduce((a, b) => (f(b) < f(a) ? b : a));
const maxBy = <T,>(xs: T[], f: (x: T) => number) => xs.reduce((a, b) => (f(b) > f(a) ? b : a));

function buildCtx(item: ProductIdea): Ctx {
  const p = platform(item.platform);
  const wrap = (names: string[]): Row[] => names.map((name) => ({ name, g: ingredient(name) }));
  const all = wrap(item.ingredients);
  const added = wrap(item.added.length ? item.added : item.ingredients);

  const allergens: Allergen[] = [];
  for (const { g } of all) for (const a of g.allergens) if (!allergens.includes(a)) allergens.push(a);
  const newAllergens = allergens.filter((a) => !p.residentAllergens.includes(a));

  const peakAw = Math.max(...all.filter(({ name }) => name !== "Water").map(({ g }) => g.aw));

  // Ingredient caps and water activity both shorten the real code life.
  const caps = all.map(({ g }) => g.shelfCap).filter((d): d is number => d != null);
  const frozenDays = Math.min(p.shelfDaysFrozen, ...(caps.length ? caps : [Infinity]));
  const awFactor = peakAw >= 0.9 ? 0.4 : peakAw >= 0.82 ? 0.65 : peakAw >= 0.7 ? 0.85 : 1;
  const thawedDays = Math.max(1, Math.round(p.shelfDaysThawed * awFactor));

  return {
    p,
    item,
    all,
    added,
    allergens,
    newAllergens,
    newBurden: newAllergens.reduce((s, a) => s + ALLERGEN_BURDEN[a], 0),
    peakAw,
    worstProcess: minBy(added, (x) => x.g.process),
    avgProcess: added.reduce((s, x) => s + x.g.process, 0) / added.length,
    dearest: maxBy(added, (x) => x.g.cost),
    scarcest: minBy(all, (x) => x.g.sourcing),
    maxLead: Math.max(...added.map((x) => x.g.leadWeeks)),
    unapproved: added.filter((x) => !x.g.approved),
    unstable: added.filter((x) => !x.g.thermalStable),
    // Yogurt is already handled under the naan line's cold-side spec.
    coldChain: all.filter((x) => x.g.coldChain && x.name !== "Yogurt"),
    frozenDays,
    thawedDays,
    bestStory: maxBy(added, (x) => x.g.story),
  };
}

/* ----------------------------------------------------------------- scores --- */

function scores(c: Ctx): Record<FeasKey, number> {
  const { p } = c;

  // A wet inclusion on a low-tolerance format — lamination, lean dough — is the
  // classic failure mode. Penalise it against the format's own tolerance.
  const wetConflict = c.peakAw >= 0.8 ? (10 - p.inclusionTolerance) * 2.0 : 0;

  // Lean doughs — baguette, sourdough — reject anything that isn't dry grain or
  // seed. Sugar, fat and dairy collapse the open crumb they exist for.
  const addedAw = Math.max(...c.added.map((x) => x.g.aw));
  const leanConflict = p.lean && addedAw >= 0.2 ? 9 : 0;

  const manufacturing =
    p.manufacturing -
    (10 - c.worstProcess.g.process) * 2.2 -
    (10 - c.avgProcess) * 0.8 -
    c.unapproved.length * 2 -
    wetConflict -
    leanConflict -
    // A new allergen means a dedicated run slot and a full washdown, which is a
    // scheduling and throughput cost as much as a safety one.
    c.newBurden * 0.35;

  const avgSourcing = c.all.reduce((s, x) => s + x.g.sourcing, 0) / c.all.length;
  const supply =
    20 +
    c.scarcest.g.sourcing * 5.6 +
    avgSourcing * 2.4 -
    c.maxLead * 0.85 -
    c.unapproved.length * 1.4;

  const cost =
    p.costBase -
    c.added.reduce((s, x) => s + Math.max(0, x.g.cost - 3.5) * 2.6, 0) +
    (p.core ? 2 : -5);

  const safety =
    p.safetyBase -
    c.newBurden * 0.7 -
    c.allergens.length * 0.8 -
    (c.peakAw > 0.85 ? (c.peakAw - 0.85) * 160 : 0) -
    c.coldChain.length * 7 -
    c.unapproved.length * 2.5 -
    c.unstable.length * 1.5;

  // Compressed against the platform's own base so the bar actually discriminates
  // — an unweighted sum pinned almost every core platform at the ceiling.
  const brand =
    40 +
    p.brandBase * 0.42 +
    (c.item.trendFit - 6) * 1.8 +
    (c.bestStory.g.story - 6) * 1.9 -
    (p.core ? 0 : 10);

  const shelf =
    34 +
    Math.min(34, (c.frozenDays / 270) * 34) +
    (c.thawedDays / 21) * 30 -
    c.coldChain.length * 8 -
    (c.peakAw >= 0.9 ? 6 : c.peakAw >= 0.82 ? 3 : 0);

  return {
    manufacturing: clamp(manufacturing),
    supply: clamp(supply),
    cost: clamp(cost),
    safety: clamp(safety),
    brand: clamp(brand),
    shelf: clamp(shelf),
  };
}

/* ------------------------------------------------------- summary + points --- */

const aw2 = (aw: number) => aw.toFixed(2);

function summaryFor(key: FeasKey, band: Band, c: Ctx): string {
  const { p } = c;
  switch (key) {
    case "manufacturing":
      return band === "high"
        ? `Runs on the ${p.line.toLowerCase()} with a standard changeover.`
        : band === "med"
          ? `Producible on the ${p.line.toLowerCase()}, with an added step for ${c.worstProcess.name.toLowerCase()}.`
          : p.core
            ? `${c.worstProcess.name} does not fit the ${p.line.toLowerCase()} as formulated.`
            : `No qualified line in the network — this is a capex decision first.`;
    case "supply":
      return band === "high"
        ? `Inputs are commodity-grade and already contracted.`
        : band === "med"
          ? `Mostly sourceable, with ${c.scarcest.name.toLowerCase()} as the thin point.`
          : `${c.scarcest.name} is the binding constraint on this concept.`;
    case "cost":
      return band === "high"
        ? `Margin holds at the target retail price.`
        : band === "med"
          ? `Workable margin, with ${c.dearest.name.toLowerCase()} applying the pressure.`
          : `Margin does not hold as formulated — ${c.dearest.name.toLowerCase()} is the driver.`;
    case "safety":
      return c.newAllergens.length === 0
        ? band === "high"
          ? `Low risk — no new allergen and no new control point.`
          : `No new allergen, but water activity of ${aw2(c.peakAw)} needs a control.`
        : band === "med"
          ? `Manageable: ${c.newAllergens.join(" and ")} is new to this line and needs labelling.`
          : `Elevated risk — ${c.newAllergens.join(" and ")} on a line that does not run it.`;
    case "brand":
      return band === "high"
        ? `Strongly aligned with FGF's ${p.name.toLowerCase()} positioning.`
        : band === "med"
          ? `Credible fit, with some positioning work needed.`
          : `Sits outside what FGF is known for.`;
    case "shelf":
      return band === "high"
        ? `${c.frozenDays} days frozen and a ${c.thawedDays}-day retail window — no reformulation needed.`
        : band === "med"
          ? `${c.frozenDays} days frozen, but the retail window narrows to ${c.thawedDays} days.`
          : `Only ${c.thawedDays} day${c.thawedDays === 1 ? "" : "s"} of retail window — below target as formulated.`;
  }
}

function pointsFor(key: FeasKey, c: Ctx): string[] {
  const { p } = c;
  const out: string[] = [];

  switch (key) {
    case "manufacturing":
      out.push(p.constraint);
      out.push(
        p.core
          ? `${p.line} — already qualified. Changeover: ${p.changeover.toLowerCase()}.`
          : `${p.line}. ${p.capex ?? "Capex approval required before a pilot."}`,
      );
      if (c.worstProcess.g.process <= 6) out.push(`${c.worstProcess.name}: ${c.worstProcess.g.note}`);
      if (c.newAllergens.length)
        out.push(
          `${c.newAllergens.join(" + ")} forces a dedicated end-of-shift run and a full washdown — roughly ${8 + c.newAllergens.length * 6}% of the day's throughput.`,
        );
      else out.push(`No allergen segregation needed — this can run mid-shift between existing SKUs.`);
      if (c.peakAw >= 0.8 && p.inclusionTolerance <= 5)
        out.push(
          `Water activity of ${aw2(c.peakAw)} against an inclusion tolerance of ${p.inclusionTolerance}/10 — the structure will not hold without a barrier.`,
        );
      if (p.lean && Math.max(...c.added.map((x) => x.g.aw)) >= 0.2)
        out.push(
          `${c.added.map((x) => x.name).join(", ")} adds sugar or fat to a lean formula — the open crumb this format exists for will not survive it.`,
        );
      if (p.key === "sourdough")
        out.push(`Levain tank time is the hard ceiling — a new SKU here displaces an existing one.`);
      break;

    case "supply":
      out.push(`${c.scarcest.name}: ${c.scarcest.g.note}`);
      out.push(
        c.maxLead >= 10
          ? `Longest lead time is ${c.maxLead} weeks — two planning cycles of buffer stock.`
          : `Longest lead time is ${c.maxLead} weeks, inside the normal planning horizon.`,
      );
      out.push(
        c.scarcest.g.sourcing <= 4
          ? `Single-source risk: no qualified second supplier, so a harvest or freight disruption stops the SKU.`
          : `Dual-sourced across the critical inputs.`,
      );
      if (c.unapproved.length)
        out.push(
          `${c.unapproved.map((x) => x.name).join(", ")} ${c.unapproved.length > 1 ? "are" : "is"} not yet on the approved ingredient master.`,
        );
      break;

    case "cost":
      out.push(`${c.dearest.name} is the cost driver at ${c.dearest.g.cost}/10 on the input index.`);
      out.push(c.dearest.g.note);
      out.push(
        p.core
          ? `Runs at existing line volume, so fixed cost is already absorbed.`
          : `No existing volume to absorb the fixed cost — unit economics depend entirely on forecast.`,
      );
      break;

    case "safety":
      if (c.newAllergens.length === 0) {
        out.push(
          `Declared allergens (${c.allergens.length ? c.allergens.join(", ") : "none"}) are all already resident on the ${p.line.toLowerCase()} — label copy is the only change.`,
        );
      } else {
        for (const a of c.newAllergens) out.push(ALLERGEN_CONTROL[a]);
        out.push(`Full label declaration: ${c.allergens.join(", ")}.`);
      }
      out.push(
        `Peak water activity ${aw2(c.peakAw)} — ${c.peakAw >= 0.85 ? "above the 0.85 mould-growth threshold, so a preservative system or MAP is required" : "below the 0.85 mould-growth threshold"}.`,
      );
      if (c.coldChain.length)
        out.push(`${c.coldChain.map((x) => x.name).join(", ")} require an unbroken cold chain from plant to shelf.`);
      if (p.key === "donut" || p.key === "filled-donut")
        out.push(`Fryer peroxide-value CCP and daily oil filtration already apply on this line.`);
      if (p.key === "stuffed-naan" || p.key === "filled-donut")
        out.push(`Seal integrity and fill weight become new critical control points.`);
      if (p.key === "bagel" && c.allergens.includes("Sesame"))
        out.push(`The bagel line is the only FGF asset with sesame already resident.`);
      break;

    case "brand":
      out.push(
        p.core
          ? `${p.name} is a core FGF platform — this reads as a range extension, not a bet.`
          : `${p.name} is outside FGF's current range, so it carries a positioning cost as well as a capex one.`,
      );
      out.push(`${c.bestStory.name} is the strongest consumer hook here (${c.bestStory.g.story}/10 story strength).`);
      out.push(
        c.item.trendFit >= 8
          ? `Format and trend are well matched — this is where the trend naturally lands in the portfolio.`
          : c.item.trendFit >= 6
            ? `Reasonable format-to-trend match; messaging has to do some of the work.`
            : `The trend does not naturally point at this format — expect consumer education cost.`,
      );
      break;

    case "shelf":
      out.push(`${p.distribution}: ${c.frozenDays} days frozen, ${c.thawedDays} days once thawed.`);
      {
        const capper = c.all.find(({ g }) => g.shelfCap != null && g.shelfCap === c.frozenDays);
        if (capper)
          out.push(
            `${capper.name} caps the frozen code at ${capper.g.shelfCap} days — the line itself would give ${p.shelfDaysFrozen}.`,
          );
        else out.push(`No ingredient caps the code — the format's own ${p.shelfDaysFrozen}-day frozen life stands.`);
      }
      if (c.thawedDays < p.shelfDaysThawed)
        out.push(`Water activity cuts the retail window from ${p.shelfDaysThawed} days to ${c.thawedDays}.`);
      if (c.coldChain.length)
        out.push(`Cold-chain dependency moves this off the frozen network onto chilled freight, at roughly 1.4× freight cost per unit.`);
      if (c.unstable.length)
        out.push(
          `${c.unstable.map((x) => x.name).join(", ")} degrade${c.unstable.length > 1 ? "" : "s"} through bake — apply post-bake to hold the claim.`,
        );
      break;
  }
  return out;
}

/* ------------------------------------------------------------------ build --- */

export function buildFeasibility(item: ProductIdea): FeasibilitySection[] {
  const c = buildCtx(item);
  const s = scores(c);

  return (Object.keys(META) as FeasKey[]).map((key) => {
    const score = s[key];
    const band = bandFor(score);
    return {
      key,
      title: META[key].title,
      score,
      band,
      rating: RATING[band],
      summary: summaryFor(key, band, c),
      points: pointsFor(key, c),
    };
  });
}

/** Weighted composite, used only to rank product cards within a rail. */
export function feasibilityScore(item: ProductIdea): number {
  const s = scores(buildCtx(item));
  const W: Record<FeasKey, number> = {
    manufacturing: 1.5,
    supply: 1.2,
    cost: 1.3,
    safety: 1.2,
    brand: 1.0,
    shelf: 1.3,
  };
  const keys = Object.keys(W) as FeasKey[];
  const total = keys.reduce((t, k) => t + W[k], 0);
  return Math.round(keys.reduce((t, k) => t + s[k] * W[k], 0) / total);
}
