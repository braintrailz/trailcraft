/** Shared helpers for Trailcraft scripts. Node built-ins only. */
import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("../", import.meta.url));
export const SKILLS_DIR = join(ROOT, "skills");
export const SOURCES_FILE = join(ROOT, "trailcraft.sources.json");
export const LOCK_FILE = join(ROOT, "trailcraft.lock.json");
export const MARKETPLACE_FILE = join(ROOT, ".claude-plugin", "marketplace.json");
export const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const IGNORED = new Set([".DS_Store", "Thumbs.db"]);

export const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
export const toJson = (value) => `${JSON.stringify(value, null, 2)}\n`;

/**
 * Parse the YAML subset used by SKILL.md frontmatter: top-level `key: value`
 * pairs and one level of indented maps (e.g. `metadata:`). Quotes are stripped.
 */
export function parseFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!match) return null;
  const data = {};
  let parent = null;
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const kv = /^(\s*)([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    const [, indent, key, raw] = kv;
    const value = unquote(raw.trim());
    if (indent.length === 0) {
      if (value === "") { data[key] = {}; parent = key; } else { data[key] = value; parent = null; }
    } else if (parent) {
      data[parent][key] = value;
    }
  }
  return data;
}

const unquote = (v) => (/^(["']).*\1$/.test(v) ? v.slice(1, -1) : v);

/** Files under dir as sorted POSIX-relative paths, skipping OS junk. Throws on symlinks. */
export function listFiles(dir) {
  const out = [];
  const walk = (d) => {
    for (const entry of readdirSync(d)) {
      if (IGNORED.has(entry)) continue;
      const full = join(d, entry);
      const stat = lstatSync(full);
      if (stat.isSymbolicLink()) throw new Error(`symlink not allowed: ${relative(ROOT, full)}`);
      if (stat.isDirectory()) walk(full); else out.push(relative(dir, full).split(sep).join("/"));
    }
  };
  walk(dir);
  return out.sort();
}

/** Deterministic hash of a skill: sorted (path, bytes) pairs. */
export function hashFiles(entries) {
  const h = createHash("sha256");
  for (const [path, bytes] of [...entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
    h.update(path); h.update("\0"); h.update(String(bytes.length)); h.update("\0"); h.update(bytes);
  }
  return `sha256-${h.digest("hex")}`;
}

export function hashDir(dir) {
  return hashFiles(listFiles(dir).map((p) => [p, readFileSync(join(dir, p))]));
}

/** Build the Claude Code marketplace manifest from sources + skill frontmatter. */
export function buildMarketplace(sources, skillMeta) {
  const { marketplace, skills } = sources;
  const plugin = (name, description, paths, extra = {}) => ({
    name, description, source: "./", strict: false, skills: paths, ...extra,
  });
  return {
    name: marketplace.name,
    description: marketplace.description,
    owner: marketplace.owner,
    plugins: [
      plugin("trailcraft", `All Trailcraft skills in one plugin: ${skills.map((s) => s.name).join(", ")}.`,
        skills.map((s) => `./skills/${s.name}`), { homepage: marketplace.homepage, category: "productivity" }),
      ...skills.map((s) => {
        const meta = skillMeta[s.name] ?? {};
        const requires = meta.metadata?.requires;
        const description = firstSentence(meta.description ?? s.name) + (requires ? ` Requires: ${requires}.` : "");
        return plugin(s.name, description, [`./skills/${s.name}`], {
          ...(meta.metadata?.version ? { version: meta.metadata.version } : {}),
          ...(s.category ? { category: s.category } : {}),
          ...(meta.metadata?.homepage ? { homepage: meta.metadata.homepage } : s.repo ? { homepage: s.repo.replace(/\.git$/, "") } : {}),
        });
      }),
    ],
  };
}

const firstSentence = (text) => {
  const m = /^(.+?[.!?])(\s|$)/.exec(text);
  return (m ? m[1] : text).slice(0, 300);
};

export function readSkillMeta(name) {
  return parseFrontmatter(readFileSync(join(SKILLS_DIR, name, "SKILL.md"), "utf8")) ?? {};
}
