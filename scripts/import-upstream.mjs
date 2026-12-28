#!/usr/bin/env node
// Copies the customer pages listed in upstream-pages.json out of a checkout of
// Silo-Server/siloserver.org into <out>/src/content/docs/silo/.
//
//   node scripts/import-upstream.mjs <siloserver.org checkout> [--ref origin/main] [--out dir]
//
// The only changes made are mechanical, so that the result can be merged into
// main like any other branch:
//   - /docs/x links and slugs become /x; links to pages we don't carry become text
//   - "the person who runs your server" becomes "Fluxx support"
//   - text listed under `drop` in upstream-pages.json is left out
// Rules can't conflict, so prefer them for removals. Hand edits belong on main.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync, appendFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  return i < 0 ? fallback : args.splice(i, 2)[1];
};
const here = dirname(fileURLToPath(import.meta.url));
const ref = option("--ref", "HEAD");
const out = resolve(option("--out", join(here, "..")));
const src = args[0];
if (!src) {
  console.error("usage: import-upstream.mjs <siloserver.org checkout> [--ref ref] [--out dir]");
  process.exit(2);
}

const ROOT = "src/content/docs/docs/";
const git = (...a) => execFileSync("git", ["-C", src, ...a], { encoding: "utf8", maxBuffer: 1 << 26 });
const { pages, ignored, drop = {} } = JSON.parse(readFileSync(join(here, "upstream-pages.json"), "utf8"));
const commit = git("rev-parse", `${ref}^{commit}`).trim();
const all = git("ls-tree", "-r", "--name-only", commit, ROOT).split("\n").filter(Boolean).map(f => f.slice(ROOT.length));

const missing = pages.filter(p => !all.includes(p));
if (missing.length) {
  console.error(`Not in upstream any more (moved or removed): ${missing.join(", ")}`);
  console.error("Update scripts/upstream-pages.json, then run this again.");
  process.exit(1);
}

const texts = new Map(pages.map(p => [p, git("show", `${commit}:${ROOT}${p}`)]));
const slugOf = (p, text) => {
  const m = text.match(/^slug:\s*docs\/(\S+)\s*$/m);
  if (!m) throw new Error(`${p}: no "slug: docs/..." line`);
  return m[1];
};
const ours = new Set([...texts].map(([p, text]) => slugOf(p, text)));

const link = (text, path) => {
  const [, slug = "", rest = ""] = path.match(/^\/docs(?:\/([^#?\s)]*))?(.*)$/);
  if (!slug) return `[${text}](/${rest})`;
  return ours.has(slug) ? `[${text}](/${slug}${rest})` : text;
};

const notes = [];
const dropText = (p, text) => {
  const { sections = [], paragraphs = [] } = drop[p] ?? {};
  for (const heading of sections) {
    const level = heading.match(/^#+/)[0].length;
    const lines = text.split("\n");
    const from = lines.indexOf(heading);
    if (from < 0) { notes.push(`${p}: no section "${heading}" to leave out`); continue; }
    let to = lines.findIndex((l, i) => i > from && /^#{1,6} /.test(l) && l.match(/^#+/)[0].length <= level);
    if (to < 0) to = lines.length;
    lines.splice(from, to - from);
    text = lines.join("\n");
  }
  for (const start of paragraphs) {
    const blocks = text.split("\n\n");
    const kept = blocks.filter(b => !b.trimStart().replace(/\s+/g, " ").startsWith(start));
    if (kept.length !== blocks.length - 1) notes.push(`${p}: ${blocks.length - kept.length} paragraphs start "${start}", expected 1`);
    text = kept.join("\n\n");
  }
  return text.trimEnd() + "\n";
};

// Upstream lines are wrapped, so the words can be split over two lines.
const wording = text => text.replace(
  /\b(?:the|your)\s+(?:person\s+who\s+runs\s+(?:(?:the|your)\s+server|Silo)|server(?:'s)?\s+administrators?)\b/gi,
  match => match.includes("\n") ? "Fluxx\nsupport" : "Fluxx support",
);

const target = join(out, "src/content/docs/silo");
rmSync(target, { recursive: true, force: true });
for (const [p, text] of texts) {
  const converted = dropText(p, wording(text))
    .replace(/^slug:\s*docs\/(\S+)\s*$/m, `slug: $1\nupstream: ${p}`)
    .replace(/(?<!!)\[([^\]]+)\]\((\/docs(?:[/#?][^)\s]*)?)\)/g, (_, label, path) => link(label, path));
  const left = /\]\(\/docs[/)#]|^\[[^\]]+\]:\s*\/docs/m.test(converted);
  if (left || /^import .* from/m.test(converted)) throw new Error(`${p}: needs handling this script doesn't have`);
  const file = join(target, p);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, converted);
}

const info = { repository: "https://github.com/Silo-Server/siloserver.org", commit, date: git("log", "-1", "--format=%cs", commit).trim() };
mkdirSync(join(out, "src/data"), { recursive: true });
writeFileSync(join(out, "src/data/upstream.json"), JSON.stringify(info, null, 2) + "\n");

// Customer pages we have never looked at: say so, don't add them unseen.
const unseen = all.filter(p => /^(get-started|using-silo|help|beta)\//.test(p) || !p.includes("/"))
  .filter(p => !pages.includes(p) && !(p in ignored) && !["get-started/install-silo.md", "get-started/installation-options.md", "get-started/mac.md"].includes(p));
const summary = [
  `Silo docs at ${info.repository}/commit/${commit} (${info.date}), ${pages.length} pages.`,
  notes.length ? `Rules in upstream-pages.json that need a look:\n${notes.map(n => `- ${n}`).join("\n")}` : "Every rule still matches.",
  unseen.length ? `New upstream pages to decide on: ${unseen.join(", ")}` : "No new upstream pages to decide on.",
].join("\n\n");
console.log(summary);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `summary<<EOT\n${summary}\nEOT\ncommit=${commit.slice(0, 7)}\n`);
