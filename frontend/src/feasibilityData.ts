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

const CONTENT: Record<FeasKey, Record<Band, { summary: string; points: string[] }>> = {
  manufacturing: {
    high: {
      summary: "Runs on existing lines with minimal changeover.",
      points: ["Fits current mixing and depositing equipment", "No new tooling required", "Pilot batch achievable within 2 weeks"],
    },
    med: {
      summary: "Producible with moderate line adjustments.",
      points: ["Requires a secondary finishing step", "Some tooling changeover needed", "Trial run advised before scale-up"],
    },
    low: {
      summary: "Significant line investment required.",
      points: ["New equipment needed for this format", "Extended changeover reduces throughput", "Capex approval required first"],
    },
  },
  supply: {
    high: {
      summary: "Inputs are widely available from current suppliers.",
      points: ["Key inputs are dual-sourced", "Stable, predictable lead times", "No specialty import needed"],
    },
    med: {
      summary: "Mostly sourceable with one specialty input.",
      points: ["One input on a single supplier", "Moderate lead times", "Buffer stock recommended"],
    },
    low: {
      summary: "Key inputs face sourcing constraints.",
      points: ["Specialty import with long lead time", "Limited qualified suppliers", "Seasonal availability risk"],
    },
  },
  cost: {
    high: {
      summary: "Strong margin at the target retail price.",
      points: ["Input cost within envelope", "Minimal added labour", "Favourable cost-to-value ratio"],
    },
    med: {
      summary: "Workable margin with some pressure.",
      points: ["Premium input adds cost", "Watch packaging spend", "Volume needed to hit target margin"],
    },
    low: {
      summary: "Margin is tight as currently formulated.",
      points: ["High-cost specialty inputs", "Added processing labour", "Reformulation may protect margin"],
    },
  },
  safety: {
    high: {
      summary: "Low risk profile — standard controls apply.",
      points: ["No new allergen introduced", "Covered by standard HACCP plan", "Stable under ambient handling"],
    },
    med: {
      summary: "Manageable risk with added controls.",
      points: ["New allergen requires labelling", "Additional QA checkpoint", "Validation batch required"],
    },
    low: {
      summary: "Elevated risk — needs validation.",
      points: ["Multiple allergens present", "New critical control point to establish", "Extended validation required"],
    },
  },
  brand: {
    high: {
      summary: "Strongly aligned with FGF positioning.",
      points: ["On-trend with the target consumer", "Complements the existing range", "Clear marketing story"],
    },
    med: {
      summary: "Reasonable fit with minor positioning work.",
      points: ["Adjacent to the current range", "Needs clear consumer messaging", "Test in a limited market first"],
    },
    low: {
      summary: "Stretches current brand positioning.",
      points: ["Sits outside the core range", "Consumer education needed", "Risk of range dilution"],
    },
  },
  shelf: {
    high: {
      summary: "Meets target shelf life without reformulation.",
      points: ["Stable over 90+ days frozen", "No staling concerns", "Standard packaging is sufficient"],
    },
    med: {
      summary: "Meets shelf life with packaging support.",
      points: ["Modified-atmosphere pack recommended", "Some moisture-migration risk", "Fits a typical retail window"],
    },
    low: {
      summary: "Shelf life is below target as formulated.",
      points: ["Filling shortens the stable window", "Requires MAP or preservative", "Cold-chain dependency"],
    },
  },
};

const RATING: Record<Band, string> = { high: "Strong", med: "Moderate", low: "Watch" };

// Stable hash so a given product always yields the same "random" numbers.
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function bandFor(score: number): Band {
  if (score >= 78) return "high";
  if (score >= 60) return "med";
  return "low";
}

export function buildFeasibility(productName: string): FeasibilitySection[] {
  return (Object.keys(META) as FeasKey[]).map((key) => {
    const score = 46 + (hash(productName + ":" + key) % 51); // 46–96
    const band = bandFor(score);
    return {
      key,
      title: META[key].title,
      score,
      band,
      rating: RATING[band],
      summary: CONTENT[key][band].summary,
      points: CONTENT[key][band].points,
    };
  });
}
