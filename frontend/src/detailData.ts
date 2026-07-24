import type { Trend } from "./data";

export interface PlantLine {
  name: string;
  fit: "Best Fit" | "Good Fit" | "Moderate Fit";
  desc: string;
  throughput: "High" | "Medium" | "Low";
  status: string;
  statusOk: boolean; // true = existing capability, false = needs adaptation
  icon: "laminated" | "filled" | "frozen";
}

export interface CostLine {
  label: string;
  amount: number; // in thousands
}

export interface RecoReason {
  icon: "growth" | "saturation" | "ops" | "returns";
  title: string;
  text: string;
}

export interface TrendDetailData {
  opportunityScore: number;
  opportunityLabel: string;
  launchWindow: string;
  launchLabel: string;
  saturationBlurb: string;
  saturationReasons: { text: string; positive: boolean }[];
  plantLines: PlantLine[];
  costs: CostLine[];
  totalCost: number;
  risks: string[];
  recommendation: {
    verdict: string;
    positive: boolean;
    text: string;
    reasons: RecoReason[];
  };
}

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}

function opportunityLabel(score: number) {
  if (score >= 85) return "Exceptional";
  if (score >= 70) return "Strong";
  if (score >= 50) return "Moderate";
  return "Limited";
}

const LAUNCH: Record<Trend["status"], { window: string; label: string }> = {
  "High Potential": { window: "4–6 months", label: "Ideal timeframe" },
  Emerging: { window: "6–9 months", label: "Build capability first" },
  Maturing: { window: "9–12 months", label: "Narrowing window" },
  Saturated: { window: "Not advised", label: "Window has closed" },
};

const VERDICT: Record<Trend["status"], { verdict: string; positive: boolean }> = {
  "High Potential": { verdict: "Move Forward", positive: true },
  Emerging: { verdict: "Advance to Trial", positive: true },
  Maturing: { verdict: "Monitor Closely", positive: false },
  Saturated: { verdict: "Hold / Harvest", positive: false },
};

function saturationReasons(t: Trend): { text: string; positive: boolean }[] {
  if (t.saturation < 45) {
    return [
      { text: "Low branded competition", positive: true },
      { text: "Flexible daypart appeal", positive: true },
      { text: "High social media traction", positive: true },
      { text: "Fits premium snacking trend", positive: true },
    ];
  }
  if (t.saturation < 65) {
    return [
      { text: "Moderate branded competition", positive: true },
      { text: "Differentiation increasingly required", positive: false },
      { text: "Steady but slowing search interest", positive: true },
      { text: "Private label entering the space", positive: false },
    ];
  }
  return [
    { text: "Crowded shelf with many SKUs", positive: false },
    { text: "Price pressure from private label", positive: false },
    { text: "Limited whitespace remaining", positive: false },
    { text: "Innovation fatigue among shoppers", positive: false },
  ];
}

function risks(t: Trend): string[] {
  if (t.status === "Saturated") {
    return [
      "Declining interest signals a contracting category.",
      "Heavy discounting erodes margin across the segment.",
      "New capacity would likely be under-utilized.",
      "Shopper attention is shifting to emerging formats.",
      "Limited pricing power against private label.",
    ];
  }
  if (t.status === "Maturing") {
    return [
      "Growth is slowing as the category matures.",
      "Incremental gains require premiumization or LTOs.",
      "Rising competition compresses margins.",
      "Distribution is largely built out already.",
    ];
  }
  return [
    "Higher input-cost sensitivity may pressure margins.",
    "Shelf-life and QA complexity for fillings.",
    "More delicate handling in distribution.",
    "Additional QA validation for allergens.",
    "Premium price point may limit mass adoption.",
  ];
}

export function buildDetail(t: Trend): TrendDetailData {
  const score = clamp(
    Math.round(t.growth * 0.7 + (100 - t.saturation) * 0.55),
    8,
    99
  );

  const base = t.saturation < 45 ? 320 : t.saturation < 65 ? 280 : 240;
  const costs: CostLine[] = [
    { label: "R&D / Formulation", amount: Math.round(base * 0.22) },
    { label: "Plant Trial & Validation", amount: Math.round(base * 0.19) },
    { label: "Packaging Design", amount: Math.round(base * 0.14) },
    { label: "Ingredient Sourcing", amount: Math.round(base * 0.25) },
    { label: "Commercialization / Launch", amount: Math.round(base * 0.2) },
  ];
  const totalCost = costs.reduce((s, c) => s + c.amount, 0);

  const verdict = VERDICT[t.status];

  return {
    opportunityScore: score,
    opportunityLabel: opportunityLabel(score),
    launchWindow: LAUNCH[t.status].window,
    launchLabel: LAUNCH[t.status].label,
    saturationBlurb:
      t.saturation < 45
        ? "Low saturation creates significant whitespace for innovative offerings."
        : t.saturation < 65
        ? "Moderate saturation — winning here depends on clear differentiation."
        : "High saturation leaves little room for profitable new entry.",
    saturationReasons: saturationReasons(t),
    plantLines: [
      {
        name: "Laminated Dough Line",
        fit: "Best Fit",
        desc: "Leverages existing capability with minimal changeover.",
        throughput: "High",
        status: "Existing Capability",
        statusOk: true,
        icon: "laminated",
      },
      {
        name: "Filled Pastry Line",
        fit: "Moderate Fit",
        desc: "Ideal for sweet or savory filled variants.",
        throughput: "Medium",
        status: "Minor Adaptation",
        statusOk: false,
        icon: "filled",
      },
      {
        name: "Frozen Bake-Off Line",
        fit: "Good Fit",
        desc: "Supports scaled distribution and retail convenience.",
        throughput: "High",
        status: "Existing Capability",
        statusOk: true,
        icon: "frozen",
      },
    ],
    costs,
    totalCost,
    risks: risks(t),
    recommendation: {
      verdict: verdict.verdict,
      positive: verdict.positive,
      text:
        verdict.positive
          ? `${t.name} shows ${
              score >= 85 ? "exceptional" : "strong"
            } momentum with healthy consumer interest and ${
              t.satLevel.toLowerCase()
            } market saturation. FGF has the manufacturing capability to win quickly and scale profitably. We recommend advancing to concept development and plant trials within the next 30 days.`
          : `${t.name} is ${t.status.toLowerCase()} with ${t.satLevel.toLowerCase()} saturation and ${
              t.growth < 0 ? "declining" : "slowing"
            } interest. Rather than invest in new capacity, monitor the category and protect margin on existing lines.`,
      reasons: [
        {
          icon: "growth",
          title: t.growth >= 0 ? "Strong Growth" : "Fading Demand",
          text:
            t.growth >= 0
              ? "Sustained demand across channels"
              : "Interest trending downward",
        },
        {
          icon: "saturation",
          title: `${t.satLevel} Saturation`,
          text:
            t.saturation < 45
              ? "Clear whitespace to own"
              : "Crowded, competitive shelf",
        },
        {
          icon: "ops",
          title: "Operational Fit",
          text: "Leverage existing capabilities",
        },
        {
          icon: "returns",
          title: verdict.positive ? "Attractive Returns" : "Margin Risk",
          text: verdict.positive
            ? "High potential profitability"
            : "Returns under pressure",
        },
      ],
    },
  };
}
