import * as fs from "node:fs";
import * as path from "node:path";

// One-line complaint from a cat about its human. Final line: the grievance
// is specific (a moved sunbeam), the voice is the cat's, and the joke lands
// in the final words.
const LINE =
  "He dragged my sunbeam three inches left with the curtains and now I have to re-learn the whole living room like a tourist.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
