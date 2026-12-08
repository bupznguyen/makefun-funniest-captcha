import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You have failed this test 14 times. At this point I am not checking if you are human. I am checking if you are a Roomba with a password.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

// Verify the written bytes match the entry exactly before exiting.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the expected entry");
}
if (written.length < 1 || written.length > 200) {
  throw new Error("entry length out of the 1-200 character gate");
}
