import type { Trend } from "./data";

export interface ProductIdea {
  name: string;
  emoji: string;
  desc: string;
  tag: string;
}

// The existing product lines a trend can be extended onto.
const BASE_PRODUCTS = [
  { product: "Sliced Cake", emoji: "🍰", suffix: "ribboned through the layers" },
  { product: "Muffin", emoji: "🧁", suffix: "folded through the crumb" },
  { product: "Naan", emoji: "🫓", suffix: "brushed across the top" },
  { product: "Croissant", emoji: "🥐", suffix: "piped into the centre" },
];

// Per-trend flavour note (for extension copy) + brand-new innovation concepts.
const TREND_PRODUCTS: Record<
  string,
  { note: string; innovations: ProductIdea[] }
> = {
  "Dubai Chocolate": {
    note: "pistachio-kataifi chocolate",
    innovations: [
      { name: "Dubai Chocolate Cruffin", emoji: "🥐", desc: "Flaky cruffin layered with pistachio cream and crunchy kataifi.", tag: "New format" },
      { name: "Kataifi Brownie Slab", emoji: "🍫", desc: "Fudge brownie topped with toasted kataifi and a pistachio drizzle.", tag: "Indulgent" },
      { name: "Pistachio Cream Babka", emoji: "🍞", desc: "Swirled babka with a molten pistachio-chocolate core.", tag: "Premium" },
      { name: "Chocolate Date Bar", emoji: "🍫", desc: "No-bake bar blending dark chocolate, dates and pistachio.", tag: "Better-for-you" },
    ],
  },
  "Croissant Bites": {
    note: "buttery laminated dough",
    innovations: [
      { name: "Savoury Croissant Poppers", emoji: "🥐", desc: "Bite-size croissants stuffed with cheese and herbs.", tag: "Savoury" },
      { name: "Croissant Cereal Cup", emoji: "🥣", desc: "Mini glazed croissant pieces served as a snackable cereal.", tag: "Snackable" },
      { name: "Filled Cruffin Trio", emoji: "🧁", desc: "Three-pack of cruffins with rotating seasonal fillings.", tag: "Multipack" },
      { name: "Croissant Waffle", emoji: "🧇", desc: "Laminated dough pressed into a crisp, craveable waffle.", tag: "New format" },
    ],
  },
  "Protein Bakery": {
    note: "high-protein batter",
    innovations: [
      { name: "Protein Banana Muffin", emoji: "🧁", desc: "20g-protein muffin naturally sweetened with banana.", tag: "20g protein" },
      { name: "Overnight Protein Roll", emoji: "🍞", desc: "Soft roll boosted with whey and mixed seeds.", tag: "High-protein" },
      { name: "Protein Cookie Cube", emoji: "🍪", desc: "Dense cube cookie packed with protein crisps.", tag: "Grab-and-go" },
      { name: "Chickpea Flatbread", emoji: "🫓", desc: "Savoury flatbread built on chickpea flour.", tag: "Plant protein" },
    ],
  },
  "Sourdough Snacking": {
    note: "slow-fermented sourdough",
    innovations: [
      { name: "Sourdough Snack Crackers", emoji: "🫓", desc: "Crisp crackers baked from a live starter.", tag: "Snackable" },
      { name: "Mini Sourdough Bites", emoji: "🍞", desc: "Poppable sourdough balls served with dips.", tag: "On-the-go" },
      { name: "Sourdough Pretzel Twist", emoji: "🥨", desc: "Tangy soft-baked pretzel with a sourdough base.", tag: "New format" },
      { name: "Seeded Sourdough Crisps", emoji: "🌾", desc: "Thin twice-baked crisps loaded with seeds.", tag: "Better-for-you" },
    ],
  },
  "Mini Desserts": {
    note: "indulgent mini-format",
    innovations: [
      { name: "Mini Layer Cake Jar", emoji: "🍰", desc: "Single-serve layered cake in a grab jar.", tag: "Portion control" },
      { name: "Dessert Bite Box", emoji: "🍫", desc: "Assorted mini desserts in a shareable box.", tag: "Shareable" },
      { name: "Mini Cheesecake Pops", emoji: "🧁", desc: "Bite-size cheesecakes on a stick.", tag: "Party" },
      { name: "Petit Éclair Trio", emoji: "🥐", desc: "Three mini éclairs with rotating cream fillings.", tag: "Premium" },
    ],
  },
  "Clean Label Treats": {
    note: "clean-label, simple ingredients",
    innovations: [
      { name: "Five-Ingredient Oat Bar", emoji: "🌾", desc: "Chewy bar with just five recognizable ingredients.", tag: "5 ingredients" },
      { name: "No-Additive Banana Loaf", emoji: "🍞", desc: "Naturally sweetened loaf with no preservatives.", tag: "No additives" },
      { name: "Ancient Grain Muffin", emoji: "🧁", desc: "Muffin built on spelt and rolled oats.", tag: "Whole grain" },
      { name: "Fruit-Sweetened Cookie", emoji: "🍪", desc: "Cookie sweetened only with dates and raisins.", tag: "No refined sugar" },
    ],
  },
};

export function buildExtensions(trend: Trend): ProductIdea[] {
  const note = TREND_PRODUCTS[trend.name]?.note ?? `${trend.name.toLowerCase()} flavour`;
  return BASE_PRODUCTS.map((bp) => ({
    name: `${trend.name} ${bp.product}`,
    emoji: bp.emoji,
    desc: `A ${bp.product.toLowerCase()} with ${note} ${bp.suffix}.`,
    tag: "Current line",
  }));
}

export function buildInnovations(trend: Trend): ProductIdea[] {
  return TREND_PRODUCTS[trend.name]?.innovations ?? [];
}
