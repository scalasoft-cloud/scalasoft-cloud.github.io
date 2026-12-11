// Builds the homepage from the organization's profile README.
// Usage: node build.mjs [path-to-README.md]   (default: download it from GitHub)
import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { marked } from "marked";

const SOURCE = "https://raw.githubusercontent.com/scalasoft-cloud/.github/main/profile/README.md";

const markdown = process.argv[2]
  ? await readFile(process.argv[2], "utf8")
  : await fetch(SOURCE).then((r) => {
      if (!r.ok) throw new Error(`${SOURCE}: HTTP ${r.status}`);
      return r.text();
    });

// The page header already shows the name and motto, so drop the README's H1.
const body = marked.parse(markdown.replace(/^# .*\n+/, ""));
const template = await readFile("site/template.html", "utf8");

await mkdir("_site", { recursive: true });
await writeFile("_site/index.html", template.replace("{{CONTENT}}", body));
for (const f of ["avatar.svg", "avatar.png"]) await copyFile(`site/${f}`, `_site/${f}`);
await writeFile("_site/CNAME", "scalasoft.cloud\n");
console.log("Built _site/index.html");
