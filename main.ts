// Ninety Percent Done — the honest excuse is status-report theatre:
// the updates about the work quietly ate the work itself.
import { mkdir, writeFile } from "node:fs/promises";

const parts = [
  "Honestly? I spent two days on three status updates that made it sound 90% done",
  "— which used up the time I needed for the actual 90%.",
];
const line = parts.join(" ");

if (line.length < 1 || line.length > 280) {
  throw new Error(`line is ${line.length} chars, gate is 1-280`);
}
if (line.includes("\n")) throw new Error("must be one line");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(dir, { recursive: true });
await writeFile(`${dir}/entry.txt`, line + "\n", "utf8");
console.log(`entry.txt: ${line.length} chars, one line`);
