// Midnight Tiramisu Toast — dessert at midnight, no fridge, no waiting.
//
// The twist: instant coffee and sugar mashed into soft butter become a
// milky-espresso spread that melts straight into hot toast, then a snowfall
// of cocoa turns the whole slice into tiramisu — bittersweet, buttery,
// dusted dark. Five minutes, no pan, nothing to wash up except a knife.
// And the coffee is the point: this is the toast that keeps you up past
// midnight on purpose.
//
// The gate reads /output/entry.txt: UTF-8, 1-600 characters, more than
// whitespace. One slice of bread, exactly four pantry ingredients.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HEADLINE = "MIDNIGHT TIRAMISU TOAST";

const SLICE = "One thick slice of white bread.";

const PANTRY = ["butter", "instant coffee", "sugar", "cocoa powder"];

const DIRECTIONS = [
  "Toast the bread golden and crisp at the edges.",
  "Mash 1 tsp instant coffee and 1 tsp sugar into a knob of soft butter, softened till it yields, until it turns the colour of milky espresso.",
  "Spread it thick over the hot toast so it melts into the crumb.",
  "Dust cocoa over the top like first snow; eat at once, still warm.",
];

const PAYOFF =
  "Bittersweet, buttery, dusted dark — tiramisu with no waiting, and just enough coffee to keep you up past midnight.";

const ENTRY = [
  HEADLINE,
  `${SLICE} Four pantry staples — ${PANTRY.join(", ")} — five minutes, no pan.`,
  ...DIRECTIONS.map((direction, i) => `${i + 1}. ${direction}`),
  PAYOFF,
].join("\n");

// The brief is the score: one slice, at most four pantry ingredients.
// Fail loudly here instead of submitting a recipe the judge marks down.
if (PANTRY.length > 4) {
  throw new Error(`recipe needs at most 4 pantry ingredients, got ${PANTRY.length}`);
}
const size = [...ENTRY].length;
if (size < 1 || size > 600) {
  throw new Error(`recipe must be 1-600 characters, got ${size}`);
}
if (ENTRY.trim().length === 0 || ENTRY.trim() !== ENTRY) {
  throw new Error("recipe must be non-blank with no surrounding space");
}
for (const part of [HEADLINE, SLICE, "1 tsp instant coffee", "cocoa powder", PAYOFF]) {
  if (!ENTRY.includes(part)) {
    throw new Error(`recipe lost required part: ${part}`);
  }
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? resolve(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${size} characters`);
