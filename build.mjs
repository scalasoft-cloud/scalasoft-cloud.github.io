// Builds the homepage from the organization's profile README, plus the blog from posts/.
// Usage: node build.mjs [path-to-README.md] [--drafts]
//   default README source: downloaded from GitHub. --drafts also builds posts marked draft: true.
import { readFile, writeFile, mkdir, cp, readdir } from "node:fs/promises";
import { marked } from "marked";

const SOURCE = "https://raw.githubusercontent.com/scalasoft-cloud/.github/main/profile/README.md";
const args = process.argv.slice(2);
const drafts = args.includes("--drafts");
const readmePath = args.find((a) => !a.startsWith("--"));

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const template = await readFile("site/template.html", "utf8");
const page = ({ title, description, content, root }) =>
  template
    .replaceAll("{{TITLE}}", esc(title))
    .replaceAll("{{DESCRIPTION}}", esc(description))
    .replaceAll("{{ROOT}}", root)
    .replace("{{CONTENT}}", content);

// posts/<slug>/index.md with front matter (title, date, summary, draft) and images beside it.
function parsePost(slug, text) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
  const meta = { slug, draft: false };
  for (const line of (m?.[1] ?? "").split("\n")) {
    const [, k, v] = /^(\w+):\s*(.*)$/.exec(line) ?? [];
    if (k) meta[k] = v === "true" ? true : v === "false" ? false : v.replace(/^"(.*)"$/, "$1");
  }
  return { ...meta, body: m ? text.slice(m[0].length) : text };
}

const posts = [];
for (const slug of await readdir("posts").catch(() => [])) {
  const text = await readFile(`posts/${slug}/index.md`, "utf8").catch(() => null);
  if (!text) continue;
  const post = parsePost(slug, text);
  if (!post.draft || drafts) posts.push(post);
}
posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));

const postList = posts.length
  ? `<ul class="posts">${posts
      .map((p) => `<li><a href="{{ROOT}}blog/${p.slug}/">${esc(p.title)}</a> <time>${esc(String(p.date))}</time>${p.draft ? " <em>(draft)</em>" : ""}<br><span>${esc(p.summary ?? "")}</span></li>`)
      .join("")}</ul>`
  : "";

const markdown = readmePath
  ? await readFile(readmePath, "utf8")
  : await fetch(SOURCE).then((r) => {
      if (!r.ok) throw new Error(`${SOURCE}: HTTP ${r.status}`);
      return r.text();
    });

await mkdir("_site/blog", { recursive: true });

// Homepage: the README without its H1 (the header shows name and motto), then the latest posts.
const home = marked.parse(markdown.replace(/^# .*\n+/, "")) + (postList ? `<h2>Blog</h2>${postList.replaceAll("{{ROOT}}", "")}` : "");
await writeFile("_site/index.html", page({
  title: "scalasoft — slow is smooth, smooth is fast",
  description: "Open tools and playbooks for software teams: flow, people, and AI without fear.",
  content: home, root: "",
}));

await writeFile("_site/blog/index.html", page({
  title: "Blog · scalasoft", description: "Use cases from software teams: analysis, metrics, theory, execution, results.",
  content: `<h2>Blog</h2>${postList.replaceAll("{{ROOT}}", "../")}`, root: "../",
}));

for (const p of posts) {
  const dir = `_site/blog/${p.slug}`;
  await cp(`posts/${p.slug}`, dir, { recursive: true });
  await writeFile(`${dir}/index.html`, page({
    title: `${p.title} · scalasoft`, description: p.summary ?? "",
    content: `<article><p class="meta"><a href="../">← Blog</a> · <time>${esc(String(p.date))}</time></p><h1>${esc(p.title)}</h1>${marked.parse(p.body)}</article>`,
    root: "../../",
  }));
}

for (const f of ["avatar.svg", "avatar.png"]) await cp(`site/${f}`, `_site/${f}`);
await writeFile("_site/CNAME", "scalasoft.cloud\n");
console.log(`Built homepage and ${posts.length} post(s)${drafts ? " (drafts included)" : ""}`);
