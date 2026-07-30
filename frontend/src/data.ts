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
  trendType: TrendType;
  flavours: string[];
  sources: SourceSlice[];
  status: Status;
  description: string; // consumer insight
  growth: number; // percentage
  saturation: number; // 0-100
  satLevel: SatLevel;
  insight: string; // AI explanation
  /**
   * Core FGF platforms this trend actually lands on, best fit first.
   * Keys resolve against PLATFORMS in fgfPlatform.ts.
   */
  platforms: string[];
  /** Adjacent or net-new formats worth evaluating for this trend. */
  newFormats: string[];
}

type TrendSeed = Omit<Trend, "id" | "insight">;

const SEEDS: TrendSeed[] = [
  {
    name: "Wellness & Functional Nutrition",
    emoji: "🌱",
    trendType: "Consumer Trends",
    status: "High Potential",
    growth: 65.7,
    saturation: 30,
    satLevel: "Low",
    description:
      "Consumers increasingly expect food to deliver a benefit — protein, energy, digestive health, or clean ingredients — not just taste.",
    flavours: ["Turmeric", "Golden Spice", "Seeded Grains", "Chickpea", "Pea Protein", "Ancient Grains"],
    // Functional claims land on savoury carriers, not on cake.
    platforms: ["bread", "bagel", "sourdough", "naan"],
    newFormats: ["stuffed-naan", "layer-bar", "cookie-cube"],
    sources: [
      { name: "TikTok", value: 29 },
      { name: "Mintel", value: 28 },
      { name: "Retail", value: 17 },
      { name: "News Blogs", value: 14 },
      { name: "Instagram", value: 6 },
      { name: "Google Trends", value: 6 },
    ],
  },
  {
    name: "Little Treat Culture",
    emoji: "🧁",
    trendType: "Consumer Trends",
    status: "Emerging",
    growth: 63.0,
    saturation: 48,
    satLevel: "Medium",
    description:
      "Shoppers are cutting back on big luxuries but still want affordable moments of joy and indulgence.",
    flavours: ["Brown Butter", "Salted Caramel", "Churro", "Horchata", "Tres Leches", "Honey Butter"],
    // Affordable single-serve indulgence — FGF's muffin and donut lines own this.
    platforms: ["muffin", "donut", "sliced-cake", "danish"],
    newFormats: ["cruffin", "filled-donut", "cookie-cube"],
    sources: [
      { name: "TikTok", value: 50 },
      { name: "Retail", value: 25 },
      { name: "Pinterest", value: 19 },
      { name: "News Blogs", value: 6 },
    ],
  },
  {
    name: "Global Discovery",
    emoji: "🌏",
    trendType: "Consumer Trends",
    status: "High Potential",
    growth: 81.7,
    saturation: 41,
    satLevel: "Medium",
    description:
      "Consumers actively seek flavours from other cultures and treat food as a way to explore the world.",
    flavours: ["Tahini", "Miso", "Za'atar", "Ube", "Hojicha", "Gochujang", "Matcha", "Pandan", "Yuzu"],
    // Bagel first: sesame is already resident there, so tahini and za'atar carry
    // no new allergen. Naan is FGF's natural home for savoury global flavour.
    platforms: ["bagel", "naan", "danish", "croissant"],
    newFormats: ["stuffed-naan", "cruffin", "bao"],
    sources: [
      { name: "TikTok", value: 29 },
      { name: "Retail", value: 29 },
      { name: "Pinterest", value: 18 },
      { name: "Instagram", value: 12 },
      { name: "YouTube", value: 12 },
    ],
  },
  {
    name: "Cultural Mainstreaming",
    emoji: "🥢",
    trendType: "Cultural Trends",
    status: "High Potential",
    growth: 58.0,
    saturation: 36,
    satLevel: "Medium",
    description:
      "Global flavours are no longer niche — they're becoming everyday choices for mainstream North American consumers.",
    flavours: ["Chai", "Piloncillo", "Vietnamese Coffee", "Pandan Coconut", "Lychee", "Bubble Tea"],
    platforms: ["muffin", "naan", "sliced-cake", "brioche"],
    newFormats: ["bao", "stuffed-naan", "babka"],
    sources: [
      { name: "TikTok", value: 27 },
      { name: "Retail", value: 27 },
      { name: "YouTube", value: 26 },
      { name: "Pinterest", value: 20 },
    ],
  },
  {
    name: "Newstalgia",
    emoji: "🍮",
    trendType: "Consumer Trends",
    status: "High Potential",
    growth: 68.3,
    saturation: 38,
    satLevel: "Medium",
    description:
      "Consumers want nostalgic comfort foods with a modern twist rather than completely unfamiliar products.",
    flavours: ["Butterscotch", "Sticky Toffee", "Peach Cobbler", "Vanilla Latte", "Butter Pecan", "Banana Cream"],
    platforms: ["sliced-cake", "muffin", "danish", "donut"],
    newFormats: ["filled-donut", "babka", "layer-bar"],
    sources: [
      { name: "Pinterest", value: 55 },
      { name: "Retail", value: 15 },
      { name: "TikTok", value: 10 },
      { name: "Instagram", value: 10 },
      { name: "Google Trends", value: 10 },
    ],
  },
  {
    name: "Experience & Shareability",
    emoji: "📸",
    trendType: "Visual Trends",
    status: "Maturing",
    growth: 40.3,
    saturation: 92,
    satLevel: "Very High",
    description:
      "Visual appeal, texture, and uniqueness drive purchases and social engagement as much as flavour.",
    flavours: ["Ube", "Sculpted Bread Concepts", "Dragon Fruit", "Rose Lychee", "Bubble Tea"],
    platforms: ["donut", "danish", "sliced-cake", "croissant"],
    newFormats: ["cruffin", "kouign", "filled-donut"],
    sources: [
      { name: "Instagram", value: 26 },
      { name: "TikTok", value: 21 },
      { name: "News Blogs", value: 15 },
      { name: "Mintel", value: 13 },
      { name: "YouTube", value: 10 },
      { name: "Retail", value: 10 },
      { name: "Reddit", value: 5 },
    ],
  },
  {
    name: "Premiumization",
    emoji: "💎",
    trendType: "Business Trends",
    status: "Maturing",
    growth: 37.6,
    saturation: 82,
    satLevel: "Very High",
    description:
      "Consumers will pay more when a product feels artisanal, sophisticated, or elevated.",
    flavours: ["Brown Butter", "Miso Caramel", "Hojicha", "Tahini", "Pistachio", "Yuzu Citrus"],
    // Premium reads best on FGF's laminated and enriched platforms.
    platforms: ["croissant", "choc-croissant", "brioche", "danish"],
    newFormats: ["kouign", "cruffin", "babka"],
    sources: [
      { name: "Instagram", value: 33 },
      { name: "News Blogs", value: 17 },
      { name: "Retail", value: 17 },
      { name: "Pinterest", value: 11 },
      { name: "TikTok", value: 11 },
      { name: "Reddit", value: 11 },
    ],
  },
  {
    name: "Sweet Meets Savory",
    emoji: "🍯",
    trendType: "Flavour Trends",
    status: "Emerging",
    growth: 47.0,
    saturation: 46,
    satLevel: "Medium",
    description:
      "Consumers increasingly enjoy flavour combinations that blur traditional sweet-and-savoury category rules.",
    flavours: ["Hot Honey", "Miso Caramel", "Chili Honey", "Gochujang Sweet Heat", "Mocha Hatch Chili"],
    platforms: ["naan", "bagel", "croissant", "brioche"],
    newFormats: ["stuffed-naan", "cruffin", "kouign"],
    sources: [
      { name: "Pinterest", value: 46 },
      { name: "TikTok", value: 36 },
      { name: "Instagram", value: 18 },
    ],
  },
  {
    name: "Sensory & Texture Exploration",
    emoji: "🫧",
    trendType: "Product Trends",
    status: "Maturing",
    growth: 59.0,
    saturation: 62,
    satLevel: "High",
    description:
      "Consumers are seeking richer eating experiences through texture and mouthfeel, not flavour alone.",
    flavours: ["Crunchy Seed Toppers", "Filled Formats", "Whipped Toppings", "Bubble Tea"],
    platforms: ["danish", "donut", "muffin", "brioche"],
    newFormats: ["filled-donut", "cruffin", "cookie-cube"],
    sources: [
      { name: "TikTok", value: 36 },
      { name: "Instagram", value: 28 },
      { name: "YouTube", value: 14 },
      { name: "News Blogs", value: 11 },
      { name: "Pinterest", value: 7 },
      { name: "Retail", value: 4 },
    ],
  },
  {
    name: "Story-Driven Foods",
    emoji: "📖",
    trendType: "Business Trends",
    status: "High Potential",
    growth: 55.0,
    saturation: 34,
    satLevel: "Low",
    description:
      "Consumers connect with foods that carry heritage, authenticity, and a compelling cultural backstory.",
    flavours: ["Heirloom Wheat", "Piloncillo", "Chai", "Ube", "Matcha", "Pandan"],
    platforms: ["sourdough", "baguette", "bread", "brioche"],
    newFormats: ["babka", "kouign", "bao"],
    sources: [
      { name: "Pinterest", value: 46 },
      { name: "Retail", value: 36 },
      { name: "TikTok", value: 18 },
    ],
  },
];

export const TRENDS: Trend[] = SEEDS.map((s, i) => ({
  id: i + 1,
  ...s,
  insight:
    `${s.name} is ${s.status.toLowerCase()} with ${s.satLevel.toLowerCase()} market ` +
    `saturation and ${s.growth >= 0 ? "+" : ""}${s.growth}% interest growth. ${s.description} ` +
    `For FGF, the fastest route to value is applying the strongest flavours here ` +
    `(${s.flavours.slice(0, 3).join(", ")}) to existing lines before committing to net-new innovation.`,
}));
