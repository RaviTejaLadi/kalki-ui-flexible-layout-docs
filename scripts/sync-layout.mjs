import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsRoot = path.resolve(__dirname, "..");

const candidates = [
  path.resolve(docsRoot, "../kalki-ui-flexible-layout/dist/styles.css"),
  path.resolve(docsRoot, "node_modules/kalki-ui-flexible-layout/dist/styles.css"),
];

const dest = path.resolve(docsRoot, "public/vendor/kalki-ui-flexible-layout.css");
const source = candidates.find((file) => fs.existsSync(file));

if (!source) {
  console.error(
    "sync:layout failed — could not find kalki-ui-flexible-layout CSS.\nTried:\n" +
      candidates.map((c) => `  - ${c}`).join("\n")
  );
  process.exit(1);
}

fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.copyFileSync(source, dest);
console.log(`Synced kalki-ui-flexible-layout.css from ${source}`);
