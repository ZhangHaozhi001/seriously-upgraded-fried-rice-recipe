import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Salted Egg Yolk & Lap Cheong Fried Rice
Rice: 300g cold day-old jasmine, broken up.
Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp Shaoxing, 1/2 tsp sugar, 1/2 tsp sesame oil.
Protein: 2 salted yolks, steamed 8 min, mashed; 1 lap cheong (60g), diced; 1 egg, beaten.
Vegetables: 80g peas; 3 spring onions; 2 garlic cloves.
Spice: 1/2 tsp five-spice, 1 tsp chilli flakes, white pepper.
1. Wok smoking hot. Fry lap cheong in 1 tbsp oil 2 min until crisp; push aside, scramble egg 30 sec, scoop both out.
2. Fry garlic and five-spice in 1 tbsp oil 30 sec.
3. Add rice, toss on high 2 min till grains jump. Sauce round the edge, toss 1 min; add yolks and peas, toss 1 min till golden.
4. Return sausage and egg, chilli and spring onions; toss 30 sec off the heat.
Variations: 1) 100g diced char siu or bacon instead of lap cheong. 2) 60g chopped kimchi with the peas.
Tips: 1) Cold day-old rice only. 2) Wok ripping hot, never crowd it. 3) Sauce around the edge, never on top, so it sizzles, not soaks.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${[...recipe].length} chars)`);
