/**
 * Ingredient profiles.
 *
 * One row per input FGF would have to buy, approve and run. These drive every
 * feasibility score — allergens, shelf life, sourcing risk, cost and the process
 * change each input forces on the line.
 */

import type { Allergen } from "./fgfPlatform";

export interface Ingredient {
  allergens: Allergen[];
  /** Relative cost per kg: 1 commodity → 10 specialty. */
  cost: number;
  /** Supply resilience: 1 single-source specialty import → 10 commodity, dual-sourced. */
  sourcing: number;
  /** Typical lead time in weeks. */
  leadWeeks: number;
  /** Process fit: 1 needs new equipment → 10 drops into an existing stream. */
  process: number;
  /** Water activity contribution — the single biggest driver of bakery shelf life. */
  aw: number;
  /** Does it survive a full bake without losing colour, aroma or texture? */
  thermalStable: boolean;
  /** Requires an unbroken cold chain. */
  coldChain: boolean;
  /** Already on FGF's approved ingredient master. */
  approved: boolean;
  /** Hard cap this input puts on the finished product's frozen shelf life, in days. */
  shelfCap: number | null;
  /** Consumer / brand story strength, 1-10. */
  story: number;
  note: string;
}

const DEFAULT: Ingredient = {
  allergens: [],
  cost: 5,
  sourcing: 7,
  leadWeeks: 5,
  process: 7,
  aw: 0.35,
  thermalStable: true,
  coldChain: false,
  approved: false,
  shelfCap: null,
  story: 6,
  note: "No approved supplier on file yet — treat as a vendor qualification project.",
};

export const INGREDIENTS: Record<string, Ingredient> = {
  /* ---------- Commodity base inputs ---------- */
  "Wheat flour": {
    ...DEFAULT, allergens: ["Wheat"], cost: 2, sourcing: 10, leadWeeks: 1, process: 10,
    aw: 0.14, approved: true, story: 3,
    note: "Commodity — dual-sourced across three mills with contracted pricing.",
  },
  "Heirloom wheat flour": {
    ...DEFAULT, allergens: ["Wheat"], cost: 6, sourcing: 4, leadWeeks: 8, process: 5,
    aw: 0.14, story: 10,
    note: "Contract-milled single origin — falling number and protein vary by lot, so water absorption is re-tuned every delivery.",
  },
  Water: { ...DEFAULT, cost: 1, sourcing: 10, leadWeeks: 0, process: 10, aw: 1.0, approved: true, story: 1, note: "Municipal supply." },
  Butter: {
    ...DEFAULT, allergens: ["Milk"], cost: 6, sourcing: 8, leadWeeks: 2, process: 10,
    aw: 0.16, approved: true, story: 7,
    note: "Butter is FGF's most volatile large-volume input; contracted volume covers roughly two quarters out.",
  },
  "Laminating butter": {
    ...DEFAULT, allergens: ["Milk"], cost: 7, sourcing: 6, leadWeeks: 3, process: 8,
    aw: 0.16, approved: true, story: 8,
    note: "Sheet butter at a controlled plasticity spec — a narrower supplier pool than commodity butter.",
  },
  Sugar: { ...DEFAULT, cost: 2, sourcing: 10, leadWeeks: 2, process: 10, aw: 0.1, approved: true, story: 2, note: "Commodity refined cane." },
  "Brown sugar": { ...DEFAULT, cost: 3, sourcing: 9, leadWeeks: 2, process: 10, aw: 0.3, approved: true, story: 4, note: "Commodity; slight moisture contribution." },
  "Whole egg": {
    ...DEFAULT, allergens: ["Egg"], cost: 5, sourcing: 7, leadWeeks: 2, process: 10,
    aw: 0.32, approved: true, story: 3,
    note: "Liquid egg pricing stays exposed to avian-influenza supply shocks.",
  },
  Milk: { ...DEFAULT, allergens: ["Milk"], cost: 4, sourcing: 9, leadWeeks: 1, process: 10, aw: 0.55, approved: true, story: 3, note: "Commodity dairy." },
  Yogurt: {
    ...DEFAULT, allergens: ["Milk"], cost: 4, sourcing: 8, leadWeeks: 2, process: 9,
    aw: 0.95, coldChain: true, approved: true, story: 6,
    note: "Chilled input feeding the tandoor line — already handled under the naan cold-side spec.",
  },
  Ghee: { ...DEFAULT, allergens: ["Milk"], cost: 6, sourcing: 7, leadWeeks: 4, process: 9, aw: 0.12, approved: true, story: 7, note: "Clarified butter, approved for the flatbread line." },
  Yeast: { ...DEFAULT, cost: 3, sourcing: 9, leadWeeks: 1, process: 10, aw: 0.4, approved: true, story: 2, note: "Commodity compressed and instant yeast." },
  Levain: {
    ...DEFAULT, cost: 3, sourcing: 10, leadWeeks: 0, process: 4, aw: 0.5, approved: true, story: 9,
    note: "Built in-house, but 16–20 h of tank time per batch makes fermentation capacity the real constraint.",
  },
  Salt: { ...DEFAULT, cost: 1, sourcing: 10, leadWeeks: 1, process: 10, aw: 0.1, approved: true, story: 1, note: "Commodity." },
  Malt: { ...DEFAULT, cost: 3, sourcing: 9, leadWeeks: 3, process: 10, aw: 0.2, approved: true, story: 5, note: "Diastatic malt — resident on the bagel line." },
  "Soybean oil": { ...DEFAULT, allergens: ["Soy"], cost: 3, sourcing: 9, leadWeeks: 2, process: 10, aw: 0.1, approved: true, story: 2, note: "Commodity; soy already declared network-wide." },
  "Frying oil": {
    ...DEFAULT, cost: 4, sourcing: 9, leadWeeks: 2, process: 6, aw: 0.1, approved: true, story: 2,
    note: "Carries a peroxide-value CCP and daily filtration — the fryer's standing food-safety cost.",
  },
  "Baking powder": { ...DEFAULT, cost: 2, sourcing: 10, leadWeeks: 2, process: 10, aw: 0.1, approved: true, story: 1, note: "Commodity leavening." },
  "Baking soda": { ...DEFAULT, cost: 2, sourcing: 10, leadWeeks: 2, process: 10, aw: 0.1, approved: true, story: 1, note: "Commodity leavening." },
  Vanilla: {
    ...DEFAULT, cost: 8, sourcing: 5, leadWeeks: 10, process: 10, aw: 0.3, approved: true, story: 6,
    note: "Madagascan vanilla still trades well above its pre-2016 baseline — the most price-volatile flavour on the master.",
  },
  "Dark chocolate": {
    ...DEFAULT, allergens: ["Milk", "Soy"], cost: 8, sourcing: 6, leadWeeks: 8, process: 9,
    aw: 0.35, approved: true, story: 7,
    note: "Cocoa is at record contract pricing — the single largest margin pressure on the chocolate croissant.",
  },
  "Laminated dough": { ...DEFAULT, allergens: ["Wheat", "Milk"], cost: 6, sourcing: 8, leadWeeks: 1, process: 8, aw: 0.4, approved: true, story: 7, note: "Produced in-house on the lamination line." },
  "Enriched dough": { ...DEFAULT, allergens: ["Wheat", "Milk", "Egg"], cost: 6, sourcing: 8, leadWeeks: 1, process: 8, aw: 0.4, approved: true, story: 6, note: "Produced in-house on the brioche line." },
  "Rolled oats": {
    ...DEFAULT, cost: 3, sourcing: 9, leadWeeks: 3, process: 8, aw: 0.14, approved: true, story: 7,
    note: "Oats carry a gluten cross-contact spec unless purchased certified — relevant only if a gluten-free claim is wanted.",
  },
  "Sesame seed topping": {
    ...DEFAULT, allergens: ["Sesame"], cost: 4, sourcing: 8, leadWeeks: 6, process: 9,
    aw: 0.1, approved: true, story: 5,
    note: "Already resident on the bagel line — the only place in the network where sesame is not a new allergen.",
  },

  /* ---------- Wellness & functional ---------- */
  Turmeric: {
    ...DEFAULT, cost: 4, sourcing: 7, leadWeeks: 8, process: 8, aw: 0.12, story: 7,
    note: "Stains equipment permanently — needs an extended colour flush at changeover and, ideally, a dedicated end-of-shift slot.",
  },
  "Golden Spice": {
    ...DEFAULT, cost: 5, sourcing: 7, leadWeeks: 8, process: 8, aw: 0.12, story: 7,
    note: "Turmeric-forward blend, so the same colour-carryover flush applies; the blend itself is shelf-stable and cheap.",
  },
  "Seeded Grains": {
    ...DEFAULT, allergens: ["Sesame"], cost: 4, sourcing: 8, leadWeeks: 5, process: 9,
    aw: 0.12, approved: true, story: 7,
    note: "Standard multigrain blends contain sesame — a Big-9 allergen since 2023 and resident only on the bagel line.",
  },
  "Crunchy Seed Toppers": {
    ...DEFAULT, allergens: ["Sesame"], cost: 4, sourcing: 8, leadWeeks: 5, process: 7,
    aw: 0.1, story: 7,
    note: "Needs a seed applicator at the depositor, and airborne sesame carry-over is the controlling risk on shared lines.",
  },
  Chickpea: {
    ...DEFAULT, cost: 3, sourcing: 8, leadWeeks: 6, process: 5, aw: 0.2, story: 8,
    note: "Legume flour dilutes gluten — dough strength drops roughly 15%, so vital wheat gluten has to be added back.",
  },
  "Pea Protein": {
    ...DEFAULT, cost: 6, sourcing: 6, leadWeeks: 6, process: 4, aw: 0.18, story: 8,
    note: "A beany off-note needs masking, but it is soy-free and allergen-free — which is the whole label advantage.",
  },
  "Ancient Grains": {
    ...DEFAULT, allergens: ["Wheat"], cost: 5, sourcing: 7, leadWeeks: 8, process: 7,
    aw: 0.14, story: 8,
    note: "Spelt and einkorn are contract-grown with real lot-to-lot protein variance; still wheat, so no new allergen.",
  },

  /* ---------- Little treat / newstalgia ---------- */
  "Brown Butter": {
    ...DEFAULT, allergens: ["Milk"], cost: 6, sourcing: 8, leadWeeks: 2, process: 8,
    aw: 0.15, approved: true, story: 9,
    note: "Made from butter already on site — browning is one extra kettle step, no new vendor, and it reads as premium.",
  },
  "Salted Caramel": {
    ...DEFAULT, allergens: ["Milk"], cost: 4, sourcing: 9, leadWeeks: 2, process: 9,
    aw: 0.55, approved: true, story: 8,
    note: "Bake-stable caramel already approved and running on the danish depositor.",
  },
  Churro: {
    ...DEFAULT, cost: 2, sourcing: 10, leadWeeks: 2, process: 9, aw: 0.11, approved: true, story: 7,
    note: "Cinnamon sugar — the cheapest premium cue FGF has, and it works on fried and laminated formats alike.",
  },
  Horchata: {
    ...DEFAULT, allergens: ["Milk", "Tree Nut"], cost: 5, sourcing: 6, leadWeeks: 7, process: 6,
    aw: 0.8, story: 8,
    note: "Rice-and-cinnamon base, but most commercial concentrates carry an almond declaration — reformulate almond-free or accept tree-nut segregation.",
  },
  "Tres Leches": {
    ...DEFAULT, allergens: ["Milk"], cost: 5, sourcing: 8, leadWeeks: 3, process: 3,
    aw: 0.96, thermalStable: false, coldChain: true, shelfCap: 21, story: 8,
    note: "The milk soak pushes water activity to ~0.96 — freeze-thaw syneresis, a hard cold-chain dependency and a three-week code.",
  },
  "Honey Butter": {
    ...DEFAULT, allergens: ["Milk"], cost: 5, sourcing: 8, leadWeeks: 3, process: 9,
    aw: 0.6, approved: true, story: 8,
    note: "Honey lowers water activity — it lengthens the code rather than shortening it, which is rare for a wet inclusion.",
  },
  "Sticky Toffee": {
    ...DEFAULT, allergens: ["Milk", "Sulphites"], cost: 5, sourcing: 7, leadWeeks: 4, process: 7,
    aw: 0.82, shelfCap: 150, story: 8,
    note: "Date paste raises moisture and usually carries sulphites — a Canadian priority allergen — so expect crumb migration and a label change.",
  },
  Butterscotch: {
    ...DEFAULT, allergens: ["Milk"], cost: 4, sourcing: 9, leadWeeks: 3, process: 9,
    aw: 0.5, approved: true, story: 7,
    note: "Approved, bake-stable and cheap — a drop-in on any batter or filling stream.",
  },
  "Banana Cream": {
    ...DEFAULT, allergens: ["Milk"], cost: 4, sourcing: 7, leadWeeks: 4, process: 4,
    aw: 0.94, thermalStable: false, coldChain: true, shelfCap: 30, story: 7,
    note: "Cream filling needs cold chain, and the banana needs enzymatic-browning control on top of that.",
  },
  "Peach Cobbler": {
    ...DEFAULT, cost: 4, sourcing: 8, leadWeeks: 5, process: 6, aw: 0.88, shelfCap: 120, story: 8,
    note: "Fruit filling at ~0.88 water activity — workable, but it needs a fat or starch barrier against the crumb.",
  },
  "Butter Pecan": {
    ...DEFAULT, allergens: ["Milk", "Tree Nut"], cost: 8, sourcing: 5, leadWeeks: 8, process: 7,
    aw: 0.2, story: 8,
    note: "Pecan is a tree nut: segregated storage, an end-of-shift dedicated run and a post-run protein swab.",
  },
  "Vanilla Latte": {
    ...DEFAULT, allergens: ["Milk"], cost: 7, sourcing: 5, leadWeeks: 10, process: 8,
    aw: 0.4, approved: true, story: 7,
    note: "Coffee is straightforward; vanilla is the price risk and it moves several times a year.",
  },
  Pistachio: {
    ...DEFAULT, allergens: ["Tree Nut"], cost: 10, sourcing: 3, leadWeeks: 12, process: 6,
    aw: 0.25, story: 10,
    note: "Tree-nut segregation on top of a genuinely constrained global kernel market — the most expensive input in the set by a wide margin.",
  },

  /* ---------- Global discovery ---------- */
  Yuzu: {
    ...DEFAULT, cost: 10, sourcing: 2, leadWeeks: 16, process: 6, aw: 0.85,
    thermalStable: false, shelfCap: 120, story: 9,
    note: "Single-source Japanese import on a 16-week lead, and most of the aroma is lost above 180 °C — post-bake application only.",
  },
  "Yuzu Citrus": {
    ...DEFAULT, cost: 10, sourcing: 2, leadWeeks: 16, process: 6, aw: 0.85,
    thermalStable: false, shelfCap: 120, story: 9,
    note: "Same constrained Japanese supply as yuzu purée; the citrus top-note is heat-fugitive.",
  },
  Miso: {
    ...DEFAULT, allergens: ["Soy"], cost: 5, sourcing: 6, leadWeeks: 8, process: 6,
    aw: 0.55, story: 9,
    note: "Soy is already declared across FGF, so the allergen is free; the salt load is what forces a yeast-activity re-balance.",
  },
  Gochujang: {
    ...DEFAULT, allergens: ["Soy", "Wheat"], cost: 5, sourcing: 5, leadWeeks: 9, process: 5,
    aw: 0.7, story: 9,
    note: "Capsaicin survives the bake cleanly, but the colour bleeds — it needs a dedicated depositor nozzle and a purge.",
  },
  "Gochujang Sweet Heat": {
    ...DEFAULT, allergens: ["Soy", "Wheat"], cost: 5, sourcing: 5, leadWeeks: 9, process: 5,
    aw: 0.68, story: 9,
    note: "Sweetened fermented chilli paste — same colour-carryover handling as straight gochujang.",
  },
  "Za'atar": {
    ...DEFAULT, allergens: ["Sesame"], cost: 5, sourcing: 5, leadWeeks: 10, process: 8,
    aw: 0.12, story: 9,
    note: "Za'atar is sesame-based — full Big-9 declaration and an allergen washdown, unless it runs on the bagel line where sesame is already resident.",
  },
  Ube: {
    ...DEFAULT, cost: 7, sourcing: 4, leadWeeks: 12, process: 6, aw: 0.6, shelfCap: 180, story: 10,
    note: "Philippine purple yam on a seasonal harvest window; the colour holds through bake but the anthocyanin needs pH support below 7.",
  },
  Pandan: {
    ...DEFAULT, cost: 7, sourcing: 3, leadWeeks: 12, process: 6, aw: 0.5,
    thermalStable: false, story: 9,
    note: "Extract is heat-labile — the grassy top-note fades in the oven, so it works best applied post-bake.",
  },
  "Pandan Coconut": {
    ...DEFAULT, allergens: ["Tree Nut"], cost: 7, sourcing: 4, leadWeeks: 12, process: 5,
    aw: 0.55, thermalStable: false, story: 9,
    note: "The FDA classes coconut as a tree nut, so this triggers segregated scheduling in every FGF plant regardless of the pandan.",
  },
  Hojicha: {
    ...DEFAULT, cost: 8, sourcing: 3, leadWeeks: 14, process: 7, aw: 0.1, story: 9,
    note: "Roasted tea — markedly more bake-stable than matcha and roughly 30% cheaper, for most of the same consumer signal.",
  },
  Matcha: {
    ...DEFAULT, cost: 9, sourcing: 3, leadWeeks: 14, process: 5, aw: 0.1,
    thermalStable: false, story: 9,
    note: "Ceremonial-grade supply is allocated a season ahead, and chlorophyll browns above ~160 °C — the colour has to be protected post-bake.",
  },
  Tahini: {
    ...DEFAULT, allergens: ["Sesame"], cost: 6, sourcing: 6, leadWeeks: 8, process: 7,
    aw: 0.3, story: 9,
    note: "Sesame paste — Big-9 since 2023. The bagel line is the only FGF asset where sesame is already resident, which removes the segregation cost entirely.",
  },

  /* ---------- Cultural mainstreaming ---------- */
  "Bubble Tea": {
    ...DEFAULT, allergens: ["Milk"], cost: 7, sourcing: 5, leadWeeks: 8, process: 2,
    aw: 0.93, thermalStable: false, coldChain: true, shelfCap: 30, story: 8,
    note: "Tapioca pearls retrograde and turn hard below 4 °C — there is no viable frozen format without a purpose-built texture system.",
  },
  "Vietnamese Coffee": {
    ...DEFAULT, allergens: ["Milk"], cost: 5, sourcing: 7, leadWeeks: 5, process: 7,
    aw: 0.7, story: 9,
    note: "Robusta plus condensed milk — cheap and bake-stable, though caffeine content triggers a front-of-pack declaration in some provinces.",
  },
  Chai: {
    ...DEFAULT, cost: 3, sourcing: 8, leadWeeks: 5, process: 9, aw: 0.12, approved: true, story: 8,
    note: "A dry spice blend already on the ingredient master — the lowest-friction global flavour available to FGF.",
  },
  Lychee: {
    ...DEFAULT, cost: 7, sourcing: 4, leadWeeks: 11, process: 4, aw: 0.9,
    thermalStable: false, shelfCap: 90, story: 7,
    note: "High-moisture purée whose delicate aroma is largely gone after a 20-minute bake.",
  },
  "Rose Lychee": {
    ...DEFAULT, cost: 8, sourcing: 3, leadWeeks: 11, process: 4, aw: 0.9,
    thermalStable: false, shelfCap: 90, story: 8,
    note: "Rose water is heat-fugitive and polarising above ~0.05% — post-bake only, and it narrows the audience.",
  },
  Piloncillo: {
    ...DEFAULT, cost: 4, sourcing: 7, leadWeeks: 6, process: 9, aw: 0.25, story: 8,
    note: "Unrefined Mexican cane sugar — drops into any existing sugar stream and brings a single-origin story with it.",
  },

  /* ---------- Sweet meets savoury ---------- */
  "Hot Honey": {
    ...DEFAULT, cost: 6, sourcing: 7, leadWeeks: 4, process: 8, aw: 0.58, story: 10,
    note: "Honey's low water activity actually extends the code; the only real work is capping the chilli level for a mainstream palate.",
  },
  "Chili Honey": {
    ...DEFAULT, cost: 6, sourcing: 7, leadWeeks: 4, process: 8, aw: 0.58, story: 9,
    note: "Same profile as hot honey — shelf-life neutral to positive, and bake-stable.",
  },
  "Mocha Hatch Chili": {
    ...DEFAULT, allergens: ["Milk", "Soy"], cost: 7, sourcing: 6, leadWeeks: 6, process: 7,
    aw: 0.45, story: 8,
    note: "Cocoa is at record contract pricing and Hatch chile has a single New Mexico harvest window — two independent cost risks.",
  },
  "Miso Caramel": {
    ...DEFAULT, allergens: ["Soy", "Milk"], cost: 6, sourcing: 6, leadWeeks: 8, process: 5,
    aw: 0.6, story: 10,
    note: "Two-stage cook: caramel kettle first, then miso tempered in below 70 °C to keep the koji notes alive.",
  },

  /* ---------- Texture, visual and process-led ---------- */
  "Whipped Toppings": {
    ...DEFAULT, allergens: ["Milk"], cost: 5, sourcing: 8, leadWeeks: 4, process: 3,
    aw: 0.95, thermalStable: false, coldChain: true, shelfCap: 21, story: 7,
    note: "Aerated topping collapses through freeze-thaw — it mandates a chilled, short-code pack and takes FGF out of its frozen model.",
  },
  "Filled Formats": {
    ...DEFAULT, cost: 4, sourcing: 9, leadWeeks: 6, process: 3, aw: 0.8, story: 8,
    note: "Not a flavour — an injection or depositing station plus a fill-weight CCP on every unit.",
  },
  "Dragon Fruit": {
    ...DEFAULT, cost: 7, sourcing: 4, leadWeeks: 10, process: 4, aw: 0.92,
    thermalStable: false, shelfCap: 90, story: 9,
    note: "Vivid raw, muddy baked — betacyanin degrades fast, so the visual claim only survives as a post-bake glaze.",
  },
  "Sculpted Bread Concepts": {
    ...DEFAULT, cost: 5, sourcing: 9, leadWeeks: 2, process: 1, aw: 0.4, approved: true, story: 9,
    note: "A hand-finishing operation rather than an ingredient — 40–60 s of labour per unit and no automation path today.",
  },

  /* ---------- Story-driven ---------- */
  Sourdough: {
    ...DEFAULT, cost: 3, sourcing: 10, leadWeeks: 0, process: 3, aw: 0.4, approved: true, story: 9,
    note: "A fermentation schedule, not an ingredient — 16–20 h of levain tank time, which is the scarcest capacity at FGF.",
  },
  "Heirloom Wheat": {
    ...DEFAULT, allergens: ["Wheat"], cost: 6, sourcing: 4, leadWeeks: 8, process: 5,
    aw: 0.14, story: 10,
    note: "Single-origin contract milling — protein and falling number move by lot, so absorption is re-tuned every delivery.",
  },
  Bao: {
    ...DEFAULT, allergens: ["Wheat"], cost: 4, sourcing: 8, leadWeeks: 5, process: 2,
    aw: 0.7, story: 8,
    note: "Steam-set dough. FGF's network is convection and tandoor — this is an oven-technology mismatch, not a recipe problem.",
  },
  Brioche: {
    ...DEFAULT, allergens: ["Wheat", "Milk", "Egg"], cost: 6, sourcing: 8, leadWeeks: 1, process: 8,
    aw: 0.35, approved: true, story: 8,
    note: "Already a core FGF dough — the butter and egg load is the cost driver, not the capability.",
  },
};

export function ingredient(name: string): Ingredient {
  return INGREDIENTS[name] ?? DEFAULT;
}

/** Everything declarable across a full ingredient list, de-duplicated. */
export function allergensOf(names: string[]): Allergen[] {
  const set = new Set<Allergen>();
  for (const n of names) for (const a of ingredient(n).allergens) set.add(a);
  return [...set];
}
