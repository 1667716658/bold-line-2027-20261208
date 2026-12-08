import { writeFileSync } from "node:fs";

const entry =
  "In 2027, AI agents will hold more crypto than retail humans, and the richest wallet won't be the smartest model—it'll be the one nobody can sweet-talk out of its keys.";
const cap = 200;

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.length > cap) {
  throw new Error(`entry is ${entry.length} characters, over the ${cap} cap`);
}

writeFileSync(new URL("./entry.txt", import.meta.url), entry + "\n", "utf8");
console.log(entry);
console.log(`${entry.length}/${cap} characters`);
