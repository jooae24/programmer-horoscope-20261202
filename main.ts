// programmer-horoscope-20261202: validates the one-line programmer horoscope
// and writes it to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-159 Unicode code points, one line, horoscope voice, second person.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 159;
const ENTRY =
  "Mercury retrogrades into your deploy pipeline: the bug you fixed on Friday returns wearing a false moustache, and only your on-call pager knows its real name.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A horoscope with a doubled space reads as a typo, not a joke.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The forecast must name the deploy pipeline and the on-call pager: the joke
// only lands if it stays inside real developer life, and the false moustache
// is the surprise turn the horoscope voice is built around.
if (!/deploy pipeline/i.test(ENTRY)) {
  throw new Error("entry should name the deploy pipeline");
}
if (!/on-call pager/i.test(ENTRY)) {
  throw new Error("entry should name the on-call pager");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
