import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { assertSlug, contentDir, manifestFile, pagesDir } from "./lib/page-store.mjs";

const packedDir = path.join(contentDir, "pages-gzip");
const slugs = Object.keys(JSON.parse(readFileSync(manifestFile, "utf8")));

rmSync(packedDir, { recursive: true, force: true });

let packedBytes = 0;
for (const slug of slugs) {
  assertSlug(slug);
  const packed = gzipSync(readFileSync(path.join(pagesDir, `${slug}.html`)));
  const destination = path.join(packedDir, `${slug}.html.gz`);
  mkdirSync(path.dirname(destination), { recursive: true });
  writeFileSync(destination, packed);
  packedBytes += packed.length;
}

console.log(`Packed ${slugs.length} captured pages (${(packedBytes / 1_000_000).toFixed(1)} MB).`);
