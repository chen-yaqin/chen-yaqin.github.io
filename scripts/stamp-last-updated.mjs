import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Stamp the published HTML once per build. document.lastModified can fall back
// to the visitor's current time when the host omits its Last-Modified header.
const directory = path.resolve(process.argv[2] || ".");
const updatedAt = new Date();
const date = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(updatedAt);
const markup = `<time datetime="${updatedAt.toISOString()}" data-site-last-updated>${date}</time>`;
let count = 0;

async function stampDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["dist", "node_modules"].includes(entry.name)) continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await stampDirectory(file);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      const original = await readFile(file, "utf8");
      const stamped = original.replace(/<time\b[^>]*\bdata-site-last-updated\b[^>]*>[\s\S]*?<\/time>/g, markup);
      if (stamped !== original) {
        await writeFile(file, stamped);
        count += 1;
      }
    }
  }
}

await stampDirectory(directory);
console.log(`Stamped ${count} pages with the site update date ${date}.`);
