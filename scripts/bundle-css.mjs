import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";

const SRC = resolve("src/styles.css");

function bundle(filePath) {
  const dir = dirname(filePath);
  const css = readFileSync(filePath, "utf8");
  return css.replace(/@import\s+["'](.+?)["'];/g, (_, ref) => {
    return bundle(resolve(dir, ref));
  });
}

const out = bundle(SRC);
writeFileSync("dist/styles.css", out);
console.log(`dist/styles.css  ${(Buffer.byteLength(out) / 1024).toFixed(1)} kB`);
