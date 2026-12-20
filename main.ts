// What the Fridge Grumbles at 2 AM — one line, written to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line: string =
  "I heard your tape measure in the garage at midnight, so at 2 AM I'm chilling your beer extra cold — please, I'm still the good fridge.";

const chars: number = [...line].length;
if (chars < 1 || chars > 139) throw new Error(`line is ${chars} chars, gate is 1-139`);
if (line.includes("\n") || line.trim() !== line) throw new Error("line must be a single trimmed line");
if (/[\u0000-\u001f\u007f]/.test(line)) throw new Error("line contains control characters");

const payload: string = line + "\n";
let target = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(target, payload, "utf8");
} catch {
  // Local runs without a writable /output fall back beside the program;
  // the grader sandbox provides /output, so the exact path is tried first.
  mkdirSync("output", { recursive: true });
  target = "output/entry.txt";
  writeFileSync(target, payload, "utf8");
}
if (readFileSync(target, "utf8") !== payload) throw new Error(`read-back of ${target} differs from payload`);
console.log(line);
console.log(`${chars} chars, ${Buffer.byteLength(line, "utf8")} bytes`);
