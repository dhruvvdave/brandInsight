/**
 * FGF manufacturing reality.
 *
 * Every feasibility number in the app is derived from two things: the FGF line a
 * concept would run on (this file) and the ingredients it needs (ingredientData.ts).
 * Nothing here is random — change a platform number and the scores move with it.
 */

/** Declarable allergens that matter in a North American bakery. */
export type Allergen =
  | "Wheat"
  | "Milk"
  | "Egg"
  | "Soy"
  | "Sesame"
  | "Tree Nut"
  | "Peanut"
  | "Sulphites"
  | "Mustard";

/**
 * Marginal cost of *introducing* an allergen to a line that doesn't already run it.
 * Wheat is free — every FGF line is a wheat line. Sesame became a Big-9 allergen
 * under the FASTER Act in Jan 2023 and is notoriously hard to clean out of a
 * bakery. Peanut is effectively a dedicated-facility decision.
 */
export const ALLERGEN_BURDEN: Record<Allergen, number> = {
  Wheat: 0,
  Milk: 2,
  Egg: 2,
  Soy: 6,
  Sulphites: 8,
  Mustard: 10,
  Sesame: 26,
  "Tree Nut": 34,
  Peanut: 46,
};

export const ALLERGEN_CONTROL: Record<Allergen, string> = {
  Wheat: "Wheat is declared on every FGF line — no marginal control needed.",
  Milk: "Dairy is resident across the bakery; label update only.",
  Egg: "Egg is resident across the bakery; label update only.",
  Soy: "Soy (lecithin, oil) already runs at FGF — declaration only.",
  Sulphites:
    "Sulphites from dried fruit require a Canadian priority-allergen declaration.",
  Mustard:
    "Mustard is a Canadian priority allergen — full declaration and segregation.",
  Sesame:
    "Sesame is Big-9 as of Jan 2023 and clings to equipment — dedicated run, full wet washdown, protein swab before the next SKU.",
  "Tree Nut":
    "Tree nut forces segregated storage, a dedicated run slot at end-of-shift, and a validated allergen washdown.",
  Peanut:
    "FGF plants are peanut-free. This is a dedicated-facility decision, not a changeover.",
};

export interface Platform {
  key: string;
  /** Consumer-facing product name. */
  name: string;
  emoji: string;
  /** The actual FGF asset it runs on. */
  line: string;
  /** Is this one of FGF's core platforms? */
  core: boolean;
  /** Base recipe already approved on the line. */
  base: string[];
  /** How a trend flavour is applied to this format. */
  suffix: string;

  manufacturing: number; // 0-100 before ingredient penalties
  capacity: number;
  costBase: number;
  safetyBase: number;
  brandBase: number;
  distributionScore: number;

  shelfDaysFrozen: number;
  shelfDaysThawed: number;
  distribution: string;

  residentAllergens: Allergen[];
  changeover: string;
  constraint: string;
  /** 0-10: how well the format carries wet or heavy inclusions. */
  inclusionTolerance: number;
  /** Lean formula — sugar, fat and dairy additions wreck the crumb structure. */
  lean?: boolean;
  /** Capex / tooling note for non-core formats. */
  capex?: string;
}

/**
 * FGF's core platforms — sliced cakes, croissants, muffins, naan, danishes,
 * bagels, bread, baguettes, donuts, whole loaves, sourdough, brioche and
 * chocolate croissants — plus the adjacent formats innovation would reach for.
 */
export const PLATFORMS: Platform[] = [
  {
    key: "muffin",
    name: "Muffin",
    emoji: "🧁",
    line: "Muffin & cupcake depositing line",
    core: true,
    base: ["Wheat flour", "Sugar", "Soybean oil", "Whole egg", "Baking powder", "Milk"],
    suffix: "folded through the crumb",
    manufacturing: 94,
    capacity: 93,
    costBase: 86,
    safetyBase: 91,
    brandBase: 91,
    distributionScore: 92,
    shelfDaysFrozen: 270,
    shelfDaysThawed: 21,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk", "Egg", "Soy"],
    changeover: "Cup and batter change, ~30 min",
    constraint:
      "The most forgiving format FGF runs — inclusions, swirls and toppers all drop straight into the depositor.",
    inclusionTolerance: 9,
  },
  {
    key: "sliced-cake",
    name: "Sliced Cake",
    emoji: "🍰",
    line: "Sliced cake & loaf cake line",
    core: true,
    base: ["Wheat flour", "Butter", "Sugar", "Whole egg", "Baking powder", "Vanilla"],
    suffix: "ribboned through the layers",
    manufacturing: 92,
    capacity: 90,
    costBase: 84,
    safetyBase: 90,
    brandBase: 90,
    distributionScore: 88,
    shelfDaysFrozen: 270,
    shelfDaysThawed: 14,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk", "Egg", "Soy"],
    changeover: "Batter changeover and colour flush, ~45 min",
    constraint:
      "Batter-deposit line takes ribbons and swirls without retooling; slab depth caps inclusion size.",
    inclusionTolerance: 9,
  },
  {
    key: "choc-croissant",
    name: "Chocolate Croissant",
    emoji: "🥐",
    line: "Laminated dough line — baton insertion",
    core: true,
    base: ["Wheat flour", "Laminating butter", "Milk", "Sugar", "Yeast", "Dark chocolate"],
    suffix: "layered alongside the chocolate batons",
    manufacturing: 95,
    capacity: 92,
    costBase: 72,
    safetyBase: 90,
    brandBase: 96,
    distributionScore: 90,
    shelfDaysFrozen: 365,
    shelfDaysThawed: 4,
    distribution: "Frozen dough → proof-and-bake",
    residentAllergens: ["Wheat", "Milk", "Soy"],
    changeover: "Baton hopper swap, ~40 min",
    constraint:
      "FGF's highest-throughput laminated SKU. The baton inserter accepts a second solid insert; wet fillings still break the layers.",
    inclusionTolerance: 5,
  },
  {
    key: "croissant",
    name: "Croissant",
    emoji: "🥐",
    line: "Laminated dough line",
    core: true,
    base: ["Wheat flour", "Laminating butter", "Milk", "Sugar", "Yeast", "Salt"],
    suffix: "worked into the lamination",
    manufacturing: 93,
    capacity: 91,
    costBase: 78,
    safetyBase: 90,
    brandBase: 95,
    distributionScore: 90,
    shelfDaysFrozen: 365,
    shelfDaysThawed: 3,
    distribution: "Frozen dough → proof-and-bake",
    residentAllergens: ["Wheat", "Milk", "Egg"],
    changeover: "Dough block change and sheeter reset, ~60 min",
    constraint:
      "Lamination is FGF's signature asset but its tightest constraint: anything above ~0.80 water activity collapses the layer structure.",
    inclusionTolerance: 4,
  },
  {
    key: "danish",
    name: "Danish",
    emoji: "🥮",
    line: "Laminated dough line — filling depositor",
    core: true,
    base: ["Wheat flour", "Laminating butter", "Milk", "Whole egg", "Sugar", "Yeast"],
    suffix: "deposited into the centre well",
    manufacturing: 90,
    capacity: 86,
    costBase: 79,
    safetyBase: 84,
    brandBase: 89,
    distributionScore: 84,
    shelfDaysFrozen: 270,
    shelfDaysThawed: 4,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk", "Egg"],
    changeover: "Depositor purge and nozzle change, ~35 min",
    constraint:
      "The one laminated format built for fillings — the depositor already exists, so wet trend flavours land here first.",
    inclusionTolerance: 8,
  },
  {
    key: "bagel",
    name: "Bagel",
    emoji: "🥯",
    line: "Kettle-boil bagel line",
    core: true,
    base: ["Wheat flour", "Malt", "Yeast", "Salt", "Sesame seed topping"],
    suffix: "worked into the dough and the topping",
    manufacturing: 88,
    capacity: 89,
    costBase: 90,
    safetyBase: 92,
    brandBase: 86,
    distributionScore: 93,
    shelfDaysFrozen: 365,
    shelfDaysThawed: 10,
    distribution: "Frozen → thaw-and-serve",
    // Sesame and poppy toppings already run here — this is the only FGF line
    // where sesame is resident, which changes the maths for tahini and za'atar.
    residentAllergens: ["Wheat", "Sesame", "Soy"],
    changeover: "Topping hopper change, ~25 min",
    constraint:
      "Boil-then-bake gives the longest thaw window at FGF, and sesame is already resident so seed- and tahini-led concepts carry no new allergen.",
    inclusionTolerance: 6,
  },
  {
    key: "naan",
    name: "Naan",
    emoji: "🫓",
    line: "Tandoor tunnel-oven flatbread line",
    core: true,
    base: ["Wheat flour", "Yogurt", "Yeast", "Ghee", "Salt"],
    suffix: "brushed and blistered across the top",
    manufacturing: 87,
    capacity: 84,
    costBase: 85,
    safetyBase: 86,
    brandBase: 84,
    distributionScore: 86,
    shelfDaysFrozen: 270,
    shelfDaysThawed: 7,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk"],
    changeover: "Brush-station and topping change, ~30 min",
    constraint:
      "Naan is FGF's natural carrier for savoury and global flavour — top-applied, so nothing has to survive a full crumb bake.",
    inclusionTolerance: 7,
  },
  {
    key: "bread",
    name: "Whole Loaf",
    emoji: "🍞",
    line: "Pan bread line",
    core: true,
    base: ["Wheat flour", "Water", "Yeast", "Salt", "Soybean oil"],
    suffix: "milled into the grain blend",
    manufacturing: 91,
    capacity: 95,
    costBase: 92,
    safetyBase: 93,
    brandBase: 82,
    distributionScore: 94,
    shelfDaysFrozen: 180,
    shelfDaysThawed: 18,
    distribution: "Ambient, 18-day code",
    residentAllergens: ["Wheat", "Soy"],
    changeover: "Grain blend change, ~25 min",
    constraint:
      "Highest throughput asset in the network. Takes seeds and grains happily; sweet or wet inclusions foul the pan.",
    inclusionTolerance: 7,
  },
  {
    key: "baguette",
    name: "Baguette",
    emoji: "🥖",
    line: "Steam-injected lean dough line",
    core: true,
    base: ["Wheat flour", "Water", "Yeast", "Salt"],
    suffix: "scored into the crust",
    manufacturing: 89,
    capacity: 87,
    costBase: 93,
    safetyBase: 92,
    brandBase: 85,
    distributionScore: 84,
    shelfDaysFrozen: 365,
    shelfDaysThawed: 1,
    distribution: "Frozen par-bake → bake-off",
    residentAllergens: ["Wheat"],
    changeover: "Recipe change, ~20 min",
    constraint:
      "A four-ingredient lean formula. Sugar and fat additions destroy the open crumb, and the thaw window is a single day.",
    inclusionTolerance: 3,
    lean: true,
  },
  {
    key: "sourdough",
    name: "Sourdough",
    emoji: "🍞",
    line: "Long-fermentation sourdough line",
    core: true,
    base: ["Heirloom wheat flour", "Levain", "Water", "Salt"],
    suffix: "fermented into the crumb",
    manufacturing: 82,
    capacity: 74,
    costBase: 84,
    safetyBase: 94,
    brandBase: 92,
    distributionScore: 86,
    shelfDaysFrozen: 270,
    shelfDaysThawed: 9,
    distribution: "Frozen par-bake → bake-off",
    residentAllergens: ["Wheat"],
    changeover: "Levain schedule reset, ~4 h of tank time",
    constraint:
      "Levain tank capacity — not oven time — is the bottleneck: 16–20 h per batch means any new SKU displaces an existing one.",
    inclusionTolerance: 4,
    lean: true,
  },
  {
    key: "brioche",
    name: "Brioche",
    emoji: "🍞",
    line: "Enriched dough line",
    core: true,
    base: ["Wheat flour", "Butter", "Whole egg", "Milk", "Sugar", "Yeast"],
    suffix: "enriched into the dough",
    manufacturing: 88,
    capacity: 82,
    costBase: 74,
    safetyBase: 88,
    brandBase: 90,
    distributionScore: 88,
    shelfDaysFrozen: 270,
    shelfDaysThawed: 7,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk", "Egg", "Soy"],
    changeover: "Dough change and moulder reset, ~45 min",
    constraint:
      "High butter and egg load already carries the cost; the dough is strong enough to hold swirls and inclusions.",
    inclusionTolerance: 7,
  },
  {
    key: "donut",
    name: "Donut",
    emoji: "🍩",
    line: "Fryer and glaze line",
    core: true,
    base: ["Wheat flour", "Sugar", "Whole egg", "Yeast", "Frying oil"],
    suffix: "glazed over the top",
    manufacturing: 85,
    capacity: 83,
    costBase: 82,
    safetyBase: 78,
    brandBase: 88,
    distributionScore: 76,
    shelfDaysFrozen: 180,
    shelfDaysThawed: 3,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk", "Egg", "Soy"],
    changeover: "Glaze tank flush, ~40 min",
    constraint:
      "Glaze and topping changes are fast, but the fryer carries a peroxide-value CCP and the finished product has the shortest code at FGF.",
    inclusionTolerance: 8,
  },

  /* ---------- Adjacent / net-new formats (innovation) ---------- */
  {
    key: "cruffin",
    name: "Cruffin",
    emoji: "🥐",
    line: "Laminated dough line + muffin tray tooling",
    core: false,
    base: ["Laminated dough", "Laminating butter", "Sugar", "Whole egg", "Yeast"],
    suffix: "piped into the centre",
    manufacturing: 68,
    capacity: 62,
    costBase: 70,
    safetyBase: 85,
    brandBase: 78,
    distributionScore: 82,
    shelfDaysFrozen: 240,
    shelfDaysThawed: 3,
    distribution: "Frozen → proof-and-bake",
    residentAllergens: ["Wheat", "Milk", "Egg"],
    changeover: "Cutter and tray tooling change, ~90 min",
    constraint:
      "The closest net-new format to FGF's existing capability — it reuses the lamination line and adds tooling, not an oven.",
    inclusionTolerance: 6,
    capex: "Rotary cutter + tray tooling, ~$180K. No new oven or proofer.",
  },
  {
    key: "filled-donut",
    name: "Filled Doughnut",
    emoji: "🍩",
    line: "Fryer line + injection station",
    core: false,
    base: ["Wheat flour", "Sugar", "Whole egg", "Yeast", "Frying oil"],
    suffix: "injected into the centre",
    manufacturing: 74,
    capacity: 70,
    costBase: 76,
    safetyBase: 70,
    brandBase: 84,
    distributionScore: 72,
    shelfDaysFrozen: 150,
    shelfDaysThawed: 2,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk", "Egg", "Soy"],
    changeover: "Injector nozzle and glaze change, ~60 min",
    constraint:
      "Bolts an injector onto an existing fryer line, but a filled product adds a fill-weight CCP and cuts the code roughly in half.",
    inclusionTolerance: 9,
    capex: "Multi-head jelly injector, ~$220K, retrofits the existing line.",
  },
  {
    key: "kouign",
    name: "Kouign-Amann",
    emoji: "🥐",
    line: "Laminated dough line + caramelising trays",
    core: false,
    base: ["Laminated dough", "Laminating butter", "Sugar", "Salt"],
    suffix: "caramelised into the sugar crust",
    manufacturing: 64,
    capacity: 58,
    costBase: 66,
    safetyBase: 82,
    brandBase: 82,
    distributionScore: 80,
    shelfDaysFrozen: 240,
    shelfDaysThawed: 3,
    distribution: "Frozen → bake-off in tray",
    residentAllergens: ["Wheat", "Milk"],
    changeover: "Tray load-out and oven profile change, ~2 h",
    constraint:
      "Uses the lamination line, but caramelising sugar in-tray means the trays leave the line dirty — a real throughput and sanitation cost.",
    inclusionTolerance: 5,
    capex: "Silicone-lined caramelising trays and a tray washer uplift, ~$310K.",
  },
  {
    key: "stuffed-naan",
    name: "Stuffed Naan",
    emoji: "🫓",
    line: "Flatbread line + sheeting and sealing station",
    core: false,
    base: ["Wheat flour", "Yogurt", "Yeast", "Ghee", "Salt"],
    suffix: "sealed inside the pocket",
    manufacturing: 66,
    capacity: 60,
    costBase: 74,
    safetyBase: 74,
    brandBase: 80,
    distributionScore: 78,
    shelfDaysFrozen: 210,
    shelfDaysThawed: 5,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk"],
    changeover: "Sealer tooling and filling purge, ~75 min",
    constraint:
      "Adds a two-sheet seal to the tandoor line. Seal integrity becomes a CCP and a filled flatbread loses the top-applied advantage.",
    inclusionTolerance: 9,
    capex: "Sheeting and rotary sealing station, ~$260K.",
  },
  {
    key: "babka",
    name: "Babka",
    emoji: "🍞",
    line: "Enriched dough line + hand-twist finishing",
    core: false,
    base: ["Enriched dough", "Butter", "Whole egg", "Sugar", "Yeast"],
    suffix: "twisted through the swirl",
    manufacturing: 56,
    capacity: 48,
    costBase: 62,
    safetyBase: 84,
    brandBase: 74,
    distributionScore: 82,
    shelfDaysFrozen: 240,
    shelfDaysThawed: 8,
    distribution: "Frozen → thaw-and-serve",
    residentAllergens: ["Wheat", "Milk", "Egg", "Soy"],
    changeover: "Manual station set-up, ~2 h",
    constraint:
      "The twist-and-braid step has no automation at FGF today — it is hand-finished, which caps output and puts labour into every unit.",
    inclusionTolerance: 8,
    capex: "Automated twisting station, ~$540K, or accept ~35 s/unit of labour.",
  },
  {
    key: "layer-bar",
    name: "Layer Bar",
    emoji: "🍫",
    line: "No slab-and-cut line in network",
    core: false,
    base: ["Rolled oats", "Butter", "Sugar", "Wheat flour"],
    suffix: "layered between the bases",
    manufacturing: 46,
    capacity: 42,
    costBase: 64,
    safetyBase: 82,
    brandBase: 56,
    distributionScore: 86,
    shelfDaysFrozen: 300,
    shelfDaysThawed: 21,
    distribution: "Ambient, 21-day code",
    residentAllergens: ["Wheat", "Milk", "Soy"],
    changeover: "n/a — no qualified line",
    constraint:
      "FGF runs no slab-depositing or ultrasonic cutting asset. Great shelf life, but every unit of it would be co-manufactured or greenfield.",
    inclusionTolerance: 8,
    capex: "Slab depositor + ultrasonic cutter + wrapper, ~$2.4M greenfield.",
  },
  {
    key: "cookie-cube",
    name: "Cookie Cube",
    emoji: "🍪",
    line: "No cookie line in network",
    core: false,
    base: ["Wheat flour", "Butter", "Brown sugar", "Whole egg", "Baking soda"],
    suffix: "loaded through the dough",
    manufacturing: 40,
    capacity: 36,
    costBase: 60,
    safetyBase: 86,
    brandBase: 54,
    distributionScore: 88,
    shelfDaysFrozen: 300,
    shelfDaysThawed: 14,
    distribution: "Frozen dough → bake-off",
    residentAllergens: ["Wheat", "Milk", "Egg", "Soy"],
    changeover: "n/a — no qualified line",
    constraint:
      "Wire-cut cookie dough is outside FGF's asset base entirely — different depositor, different oven profile, different pack format.",
    inclusionTolerance: 9,
    capex: "Wire-cut depositor + tunnel oven, ~$3.1M net-new line.",
  },
  {
    key: "bao",
    name: "Steamed Bao",
    emoji: "🥟",
    line: "No steam-set capability in network",
    core: false,
    base: ["Wheat flour", "Sugar", "Yeast", "Soybean oil"],
    suffix: "folded into the filling",
    manufacturing: 34,
    capacity: 30,
    costBase: 58,
    safetyBase: 80,
    brandBase: 44,
    distributionScore: 70,
    shelfDaysFrozen: 180,
    shelfDaysThawed: 3,
    distribution: "Frozen → steam or microwave",
    residentAllergens: ["Wheat", "Soy"],
    changeover: "n/a — no qualified line",
    constraint:
      "Bao is steam-set, not baked. FGF's entire network is convection and tandoor — this is an oven-technology mismatch, not a recipe problem.",
    inclusionTolerance: 9,
    capex: "Continuous steam tunnel + proofer, ~$2.8M, plus a new pack format.",
  },
];

export const PLATFORM_BY_KEY: Record<string, Platform> = Object.fromEntries(
  PLATFORMS.map((p) => [p.key, p]),
);

export function platform(key: string): Platform {
  return PLATFORM_BY_KEY[key] ?? PLATFORMS[0];
}
