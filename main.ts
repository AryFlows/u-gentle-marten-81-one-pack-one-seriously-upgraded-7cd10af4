import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Miso-Lime Bowl
Need: 1 pack instant noodles+seasoning. Broth mix: 400ml water, 1 tsp miso, 1 tbsp butter, 1 tsp soy, 1/2 tsp sugar, 1 tbsp lime. Protein: 60g cooked chicken. Veg: 40g shredded cabbage, 2 spring onions. Egg: 1 egg. Toppings: 1 tbsp crushed peanuts, 1 tsp chilli crisp, 1 shallot, 1 tbsp vinegar, 1 tsp sesame oil, 1 garlic clove.
Cook: 1) Slice shallot; toss vinegar+pinch sugar, pickle 8 min. Slice onions, mince garlic. 2) Pot, high heat: boil; noodles 2 min, veg 1 min. 3) Low simmer: crack egg in, lid on, poach 3 min. Lift all to bowl; warm chicken in broth 30 sec, add. 4) Pan, medium heat: oil+whites+garlic, 90 sec, golden; pour over. 5) Off heat: whisk in mix+1/2 seasoning 20 sec, glossy; pour over; top: pickle, peanuts, chilli crisp, greens.
Variants: A) 1 tbsp peanut butter for miso+butter. B) +50g kimchi, 1 tbsp juice, half lime.
Tips: 1 Rich: butter off boil = silky not greasy. 2 Balanced: lime last; taste first. 3 Not soggy: noodles -30 sec; eat now; crunch last.`;

const count = [...TEXT].length;
if (count < 1 || count > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 non-blank characters, got ${count}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${count} chars)`);
