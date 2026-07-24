export type Status = "High Potential" | "Emerging" | "Maturing" | "Saturated";
export type SatLevel = "Low" | "Medium" | "High" | "Very High";
export type Region = "Local" | "National" | "Global";

export const REGIONS: Region[] = ["Local", "National", "Global"];

export type TrendType =
  | "Flavour Trends"
  | "Consumer Trends"
  | "Cultural Trends"
  | "Visual Trends"
  | "Product Trends"
  | "Business Trends";

export const TREND_TYPES: TrendType[] = [
  "Flavour Trends",
  "Consumer Trends",
  "Cultural Trends",
  "Visual Trends",
  "Product Trends",
  "Business Trends",
];

/** Data-source palette — fixed color per source (validated categorical set). */
export const SOURCE_COLORS: Record<string, string> = {
  "Google Trends": "#2a78d6",
  TikTok: "#eb6834",
  Reddit: "#1baf7a",
  Instagram: "#eda100",
  Pinterest: "#e87ba4",
  YouTube: "#008300",
  "News Blogs": "#4a3aa7",
  Mintel: "#e34948",
  Retail: "#0f9aa8",
};

export interface SourceSlice {
  name: string;
  value: number; // percent, slices sum to 100
}

export interface Trend {
  id: number;
  name: string;
  emoji: string;
  region: Region;
  trendType: TrendType;
  sources: SourceSlice[];
  status: Status;
  description: string;
  growth: number; // percentage, can be negative
  saturation: number; // 0-100
  satLevel: SatLevel;
  momentum: string;
  current: number[]; // interest-over-time series 0-100
  avg: number[];
  insight: string; // AI explanation
}

// Jagged rising / declining series generators (deterministic, no randomness).
const rising = [14, 22, 20, 30, 34, 45, 40, 52, 48, 58, 55, 66, 62, 74, 70, 82, 78, 90, 88, 100];
const risingMid = [20, 26, 24, 31, 29, 38, 42, 39, 47, 44, 52, 55, 51, 60, 58, 66, 63, 71, 74, 80];
const risingSoft = [30, 34, 32, 38, 41, 37, 44, 48, 45, 50, 47, 54, 52, 58, 55, 61, 59, 64, 62, 68];
const plateau = [44, 48, 46, 52, 55, 51, 57, 54, 58, 55, 60, 57, 59, 56, 61, 58, 60, 57, 62, 59];
const declining = [70, 74, 68, 72, 65, 60, 63, 55, 58, 50, 52, 46, 48, 42, 45, 40, 43, 38, 41, 36];

const avgFlat = [24, 25, 24, 26, 27, 28, 27, 26, 28, 30, 29, 30, 31, 33, 34, 33, 35, 37, 40, 42];
const avgMid = [34, 35, 34, 36, 37, 36, 38, 39, 38, 40, 41, 40, 42, 43, 42, 44, 45, 44, 46, 47];
const avgHigh = [72, 70, 68, 66, 64, 62, 60, 58, 56, 54, 52, 50, 49, 48, 47, 46, 45, 44, 43, 42];

export const TRENDS: Trend[] = [
  {
    id: 1,
    name: "Dubai Chocolate",
    emoji: "🍫",
    region: "Global",
    trendType: "Flavour Trends",
    sources: [
      { name: "TikTok", value: 34 },
      { name: "Instagram", value: 22 },
      { name: "Google Trends", value: 18 },
      { name: "YouTube", value: 14 },
      { name: "Pinterest", value: 12 },
    ],
    status: "High Potential",
    description:
      "Pistachio-and-kataifi filled chocolate bars driving viral demand across markets.",
    growth: 72.3,
    saturation: 24,
    satLevel: "Low",
    momentum: "Strong Momentum",
    current: rising,
    avg: avgFlat,
    insight:
      "Dubai Chocolate shows the strongest signal in the portfolio: +72.3% interest growth against just 24% market saturation. The gap between current trend and the 12-month average is widening every quarter — a classic breakout pattern. Low saturation means shelf space is still open; recommend fast-tracking a pistachio-kataifi SKU before mass-market entrants close the window.",
  },
  {
    id: 2,
    name: "Croissant Bites",
    emoji: "🥐",
    region: "Global",
    trendType: "Product Trends",
    sources: [
      { name: "Instagram", value: 28 },
      { name: "TikTok", value: 24 },
      { name: "Pinterest", value: 20 },
      { name: "Google Trends", value: 16 },
      { name: "News Blogs", value: 12 },
    ],
    status: "High Potential",
    description:
      "Bite-sized croissant innovations with sweet and savory fillings.",
    growth: 68.4,
    saturation: 28,
    satLevel: "Low",
    momentum: "Strong Momentum",
    current: risingMid,
    avg: avgFlat,
    insight:
      "Croissant Bites pair high growth (+68.4%) with low saturation (28%). Snackable formats over-index with younger, on-the-go shoppers. The savory variant is under-served — a strong candidate for a fast follow.",
  },
  {
    id: 3,
    name: "Protein Bakery",
    emoji: "🍪",
    region: "National",
    trendType: "Consumer Trends",
    sources: [
      { name: "Google Trends", value: 26 },
      { name: "Reddit", value: 22 },
      { name: "Mintel", value: 20 },
      { name: "News Blogs", value: 18 },
      { name: "YouTube", value: 14 },
    ],
    status: "Emerging",
    description: "High-protein baked goods for health-conscious consumers.",
    growth: 42.7,
    saturation: 35,
    satLevel: "Low",
    momentum: "Building Momentum",
    current: risingSoft,
    avg: avgMid,
    insight:
      "Protein Bakery is climbing steadily (+42.7%) with room to grow at 35% saturation. Demand is anchored by functional-nutrition shoppers. Clear-claim packaging (grams of protein front-of-pack) is the biggest conversion lever here.",
  },
  {
    id: 4,
    name: "Sourdough Snacking",
    emoji: "🍞",
    region: "National",
    trendType: "Cultural Trends",
    sources: [
      { name: "Reddit", value: 30 },
      { name: "Google Trends", value: 22 },
      { name: "Pinterest", value: 18 },
      { name: "Instagram", value: 16 },
      { name: "Retail", value: 14 },
    ],
    status: "Emerging",
    description: "Sourdough-based snacks and on-the-go options.",
    growth: 31.2,
    saturation: 41,
    satLevel: "Medium",
    momentum: "Building Momentum",
    current: risingSoft,
    avg: avgMid,
    insight:
      "Sourdough Snacking grows at +31.2% but saturation is climbing toward the mid-40s. The window is still open, though differentiation (flavor, gut-health claims) matters more here than in lower-saturation categories.",
  },
  {
    id: 5,
    name: "Mini Desserts",
    emoji: "🧁",
    region: "Local",
    trendType: "Visual Trends",
    sources: [
      { name: "Pinterest", value: 30 },
      { name: "Instagram", value: 24 },
      { name: "TikTok", value: 20 },
      { name: "YouTube", value: 16 },
      { name: "Retail", value: 10 },
    ],
    status: "Maturing",
    description: "Indulgent mini-sized desserts for any occasion.",
    growth: 12.6,
    saturation: 62,
    satLevel: "High",
    momentum: "Slowing",
    current: plateau,
    avg: avgMid,
    insight:
      "Mini Desserts are maturing: +12.6% growth against 62% saturation. The category is crowded, so incremental gains now come from premiumization and seasonal LTOs rather than net-new distribution.",
  },
  {
    id: 6,
    name: "Clean Label Treats",
    emoji: "🍪",
    region: "Local",
    trendType: "Business Trends",
    sources: [
      { name: "Mintel", value: 28 },
      { name: "Retail", value: 24 },
      { name: "News Blogs", value: 20 },
      { name: "Google Trends", value: 16 },
      { name: "Reddit", value: 12 },
    ],
    status: "Saturated",
    description: "Simple ingredients and transparent labeling baked goods.",
    growth: -4.8,
    saturation: 78,
    satLevel: "Very High",
    momentum: "Declining",
    current: declining,
    avg: avgHigh,
    insight:
      "Clean Label Treats have peaked: interest is down 4.8% and saturation sits at 78%. The 12-month average now runs above the current trend — a sign the category is contracting. Recommend harvesting margin rather than investing in new capacity.",
  },
];
