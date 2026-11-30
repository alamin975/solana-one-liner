import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Send money anywhere and it lands before your card reader beeps — Solana moves thousands of payments a second for less than a penny, so using it feels instant, not banked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Write the entry line as explicit UTF-8 text, one line, no extra content.
function writeEntry(): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", { encoding: "utf8" });
}

writeEntry();
console.log(ENTRY);
