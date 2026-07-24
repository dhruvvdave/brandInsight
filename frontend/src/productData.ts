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

// New-format concepts, filled with one of the trend's flavours.
const FORMATS: { fmt: string; emoji: string; tag: string; desc: (f: string) => string }[] = [
  { fmt: "Cruffin", emoji: "🥐", tag: "New format", desc: (f) => `Flaky cruffin filled with a smooth ${f} cream.` },
  { fmt: "Babka", emoji: "🍞", tag: "Premium", desc: (f) => `Buttery babka swirled with a ${f} ribbon.` },
  { fmt: "Cookie Cube", emoji: "🍪", tag: "Grab-and-go", desc: (f) => `Thick cube cookie loaded with ${f}.` },
  { fmt: "Layer Bar", emoji: "🍰", tag: "Shareable", desc: (f) => `Layered traybake bar built around ${f}.` },
  { fmt: "Filled Doughnut", emoji: "🍩", tag: "Indulgent", desc: (f) => `Pillowy doughnut filled and glazed with ${f}.` },
];

export function buildExtensions(trend: Trend): ProductIdea[] {
  const fl = trend.flavours;
  return BASE_PRODUCTS.map((bp, i) => {
    const flavour = fl[i % fl.length];
    return {
      name: `${flavour} ${bp.product}`,
      emoji: bp.emoji,
      desc: `A ${bp.product.toLowerCase()} with ${flavour.toLowerCase()} ${bp.suffix}.`,
      tag: "Current line",
    };
  });
}

export function buildInnovations(trend: Trend): ProductIdea[] {
  return trend.flavours.slice(0, FORMATS.length).map((flavour, i) => {
    const F = FORMATS[i % FORMATS.length];
    return {
      name: `${flavour} ${F.fmt}`,
      emoji: F.emoji,
      desc: F.desc(flavour.toLowerCase()),
      tag: F.tag,
    };
  });
}
