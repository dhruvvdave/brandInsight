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
}

type TrendSeed = Omit<Trend, "id" | "insight">;

const SEEDS: TrendSeed[] = [
  {
    name: "Wellness & Functional Nutrition",
    emoji: "🌱",
    trendType: "Consumer Trends",
    status: "High Potential",
    growth: 58.3,
    saturation: 34,
    satLevel: "Low",
    description:
      "Consumers increasingly expect food to deliver a benefit — protein, energy, digestive health, or clean ingredients — not just taste.",
    flavours: ["Turmeric", "Golden Spice", "Seeded Grains", "Chickpea", "Pea Protein", "Ancient Grains"],
    sources: [
      { name: "Mintel", value: 30 },
      { name: "Google Trends", value: 22 },
      { name: "News Blogs", value: 18 },
      { name: "Reddit", value: 16 },
      { name: "Retail", value: 14 },
    ],
  },
  {
    name: "Little Treat Culture",
    emoji: "🧁",
    trendType: "Consumer Trends",
    status: "High Potential",
    growth: 64.1,
    saturation: 29,
    satLevel: "Low",
    description:
      "Shoppers are cutting back on big luxuries but still want affordable moments of joy and indulgence.",
    flavours: ["Brown Butter", "Salted Caramel", "Churro", "Horchata", "Tres Leches", "Honey Butter"],
    sources: [
      { name: "TikTok", value: 38 },
      { name: "Instagram", value: 28 },
      { name: "Pinterest", value: 18 },
      { name: "YouTube", value: 16 },
    ],
  },
  {
    name: "Global Discovery",
    emoji: "🌏",
    trendType: "Consumer Trends",
    status: "High Potential",
    growth: 52.7,
    saturation: 31,
    satLevel: "Low",
    description:
      "Consumers actively seek flavours from other cultures and treat food as a way to explore the world.",
    flavours: ["Yuzu", "Miso", "Gochujang", "Za'atar", "Ube", "Pandan", "Hojicha", "Matcha", "Tahini"],
    sources: [
      { name: "TikTok", value: 26 },
      { name: "Instagram", value: 20 },
      { name: "Google Trends", value: 18 },
      { name: "YouTube", value: 16 },
      { name: "Reddit", value: 12 },
      { name: "Pinterest", value: 8 },
    ],
  },
  {
    name: "Cultural Mainstreaming",
    emoji: "🥢",
    trendType: "Cultural Trends",
    status: "Emerging",
    growth: 46.2,
    saturation: 42,
    satLevel: "Medium",
    description:
      "Global flavours are no longer niche — they're becoming everyday choices for mainstream North American consumers.",
    flavours: ["Pandan Coconut", "Bubble Tea", "Vietnamese Coffee", "Chai", "Lychee", "Piloncillo"],
    sources: [
      { name: "Retail", value: 28 },
      { name: "Google Trends", value: 24 },
      { name: "News Blogs", value: 20 },
      { name: "Mintel", value: 16 },
      { name: "Instagram", value: 12 },
    ],
  },
  {
    name: "Newstalgia",
    emoji: "🍮",
    trendType: "Consumer Trends",
    status: "Emerging",
    growth: 38.9,
    saturation: 45,
    satLevel: "Medium",
    description:
      "Consumers want nostalgic comfort foods with a modern twist rather than completely unfamiliar products.",
    flavours: ["Sticky Toffee", "Butterscotch", "Banana Cream", "Peach Cobbler", "Butter Pecan", "Vanilla Latte"],
    sources: [
      { name: "Pinterest", value: 30 },
      { name: "News Blogs", value: 24 },
      { name: "Google Trends", value: 20 },
      { name: "Instagram", value: 16 },
      { name: "Reddit", value: 10 },
    ],
  },
  {
    name: "Experience & Shareability",
    emoji: "📸",
    trendType: "Visual Trends",
    status: "High Potential",
    growth: 55.6,
    saturation: 33,
    satLevel: "Low",
    description:
      "Visual appeal, texture, and uniqueness drive purchases and social engagement as much as flavour.",
    flavours: ["Ube", "Dragon Fruit", "Rose Lychee", "Bubble Tea", "Sculpted Bread Concepts"],
    sources: [
      { name: "Instagram", value: 34 },
      { name: "TikTok", value: 30 },
      { name: "Pinterest", value: 22 },
      { name: "YouTube", value: 14 },
    ],
  },
  {
    name: "Premiumization",
    emoji: "💎",
    trendType: "Business Trends",
    status: "Maturing",
    growth: 22.4,
    saturation: 61,
    satLevel: "High",
    description:
      "Consumers will pay more when a product feels artisanal, sophisticated, or elevated.",
    flavours: ["Brown Butter", "Miso Caramel", "Yuzu Citrus", "Tahini", "Pistachio", "Hojicha"],
    sources: [
      { name: "Mintel", value: 34 },
      { name: "Retail", value: 26 },
      { name: "News Blogs", value: 22 },
      { name: "Google Trends", value: 18 },
    ],
  },
  {
    name: "Sweet Meets Savory",
    emoji: "🍯",
    trendType: "Flavour Trends",
    status: "Emerging",
    growth: 41.8,
    saturation: 39,
    satLevel: "Low",
    description:
      "Consumers increasingly enjoy flavour combinations that blur traditional sweet-and-savoury category rules.",
    flavours: ["Miso Caramel", "Hot Honey", "Chili Honey", "Gochujang Sweet Heat", "Mocha Hatch Chili"],
    sources: [
      { name: "Reddit", value: 28 },
      { name: "TikTok", value: 24 },
      { name: "YouTube", value: 20 },
      { name: "Google Trends", value: 16 },
      { name: "News Blogs", value: 12 },
    ],
  },
  {
    name: "Sensory & Texture Exploration",
    emoji: "🫧",
    trendType: "Product Trends",
    status: "Emerging",
    growth: 35.5,
    saturation: 44,
    satLevel: "Medium",
    description:
      "Consumers are seeking richer eating experiences through texture and mouthfeel, not flavour alone.",
    flavours: ["Bubble Tea", "Whipped Toppings", "Crunchy Seed Toppers", "Filled Formats"],
    sources: [
      { name: "TikTok", value: 40 },
      { name: "YouTube", value: 24 },
      { name: "Instagram", value: 20 },
      { name: "Reddit", value: 16 },
    ],
  },
  {
    name: "Story-Driven Foods",
    emoji: "📖",
    trendType: "Business Trends",
    status: "Maturing",
    growth: 19.7,
    saturation: 57,
    satLevel: "High",
    description:
      "Consumers connect with foods that carry heritage, authenticity, and a compelling cultural backstory.",
    flavours: ["Sourdough", "Heirloom Wheat", "Chai", "Ube", "Matcha", "Pandan", "Bao", "Brioche"],
    sources: [
      { name: "News Blogs", value: 30 },
      { name: "Reddit", value: 24 },
      { name: "Mintel", value: 20 },
      { name: "Google Trends", value: 16 },
      { name: "Retail", value: 10 },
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
