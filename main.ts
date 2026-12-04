import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = process.cwd();

const STORY =
  "Every night after the market closed, Old Tomas painted the shutters. Not signs — scenes: a whale swimming over the bakery, a river of stars across the butcher's door, a girl flying a kite above the flower shop. He never signed them. At dawn the town woke, smiled, and walked on, and Tomas went home alone to his cold soup.\n\nOne morning the whale was gone. In its place, a small hand had painted a lantern, its light still wet — and a note in wobbly letters: FOR THE MAN WHO PAINTS THE DARK.\n\nTomas laughed for the first time in years. That night he painted a door, left it open, and waited. A girl with paint on her nose slipped through it, a brush in her fist. 'Teach me,' said June, nine years old. He did. By winter, every shutter in the street was a window, and no one in town walked alone anymore.";

const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = !env
  ? join(ROOT, "out")
  : env.startsWith("/")
    ? env
    : resolve(ROOT, env);

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), STORY, "utf8");
console.log(`wrote ${STORY.length} chars to ${join(out, "entry.txt")}`);
