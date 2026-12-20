#!/usr/bin/env node
/**
 * Structural checks for Trailcraft. Errors exit 1; warnings are printed.
 *   npm run validate
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import {
  LOCK_FILE, MARKETPLACE_FILE, NAME_RE, SKILLS_DIR, SOURCES_FILE,
  hashDir, listFiles, parseFrontmatter, readJson,
} from "./lib.mjs";

export function validate() {
  const errors = [];
  const warnings = [];
  const sources = readJson(SOURCES_FILE);
  const declared = sources.skills.map((s) => s.name);
  const dirs = existsSync(SKILLS_DIR)
    ? readdirSync(SKILLS_DIR).filter((d) => statSync(join(SKILLS_DIR, d)).isDirectory()) : [];

  const dupes = declared.filter((n, i) => declared.indexOf(n) !== i);
  if (dupes.length) errors.push(`duplicate skills in sources: ${dupes.join(", ")}`);
  for (const d of dirs) if (!declared.includes(d)) errors.push(`skills/${d} is not declared in trailcraft.sources.json`);

  const metas = {};
  for (const skill of sources.skills) {
    const { name } = skill;
    const dir = join(SKILLS_DIR, name);
    const where = `skills/${name}`;
    if (!NAME_RE.test(name) || name.length > 64) errors.push(`${name}: name must be lowercase-hyphenated, ≤64 chars`);
    if (skill.source === "inline" && skill.credit === undefined) warnings.push(`${name}: inline skill has no 'credit' (fine if wholly yours)`);
    if (!existsSync(join(dir, "SKILL.md"))) { errors.push(`${where}/SKILL.md missing (run npm run sync)`); continue; }
    try { listFiles(dir); } catch (e) { errors.push(`${where}: ${e.message}`); }
    const fm = parseFrontmatter(readFileSync(join(dir, "SKILL.md"), "utf8"));
    if (!fm) { errors.push(`${where}/SKILL.md has no frontmatter`); continue; }
    metas[name] = fm;
    if (fm.name !== name) errors.push(`${where}: frontmatter name '${fm.name}' must equal folder name`);
    if (!fm.description) errors.push(`${where}: description is required`);
    else if (fm.description.length > 1024) errors.push(`${where}: description is ${fm.description.length} chars (max 1024)`);
    if (!fm.license && !existsSync(join(dir, "LICENSE"))) warnings.push(`${name}: no license in frontmatter or LICENSE file`);
    if (!fm.metadata?.version) warnings.push(`${name}: no metadata.version`);
    if (!fm.metadata?.author) warnings.push(`${name}: no metadata.author`);
  }

  for (const [name, fm] of Object.entries(metas)) {
    for (const dep of (fm.metadata?.requires ?? "").split(/[,\s]+/).filter(Boolean)) {
      if (!metas[dep]) errors.push(`${name}: requires '${dep}', which is not in Trailcraft`);
    }
  }

  if (!existsSync(LOCK_FILE)) errors.push("trailcraft.lock.json missing (run npm run sync)");
  else {
    const lock = readJson(LOCK_FILE).skills ?? {};
    for (const name of declared) {
      if (!lock[name]) { errors.push(`${name}: not in lock (run npm run sync)`); continue; }
      if (existsSync(join(SKILLS_DIR, name)) && hashDir(join(SKILLS_DIR, name)) !== lock[name].sha256) {
        errors.push(`skills/${name} was edited by hand; change the source repo and run npm run sync${
          lock[name].source === "inline" ? " (inline: just run npm run sync)" : ""}`);
      }
    }
    for (const name of Object.keys(lock)) if (!declared.includes(name)) errors.push(`lock has stale entry '${name}'`);
  }

  if (!existsSync(MARKETPLACE_FILE)) errors.push(".claude-plugin/marketplace.json missing (run npm run sync)");
  else {
    const market = readJson(MARKETPLACE_FILE);
    const covered = new Set(market.plugins.flatMap((p) => p.skills ?? []));
    for (const name of declared) if (!covered.has(`./skills/${name}`)) errors.push(`marketplace does not ship ${name}`);
    for (const p of market.plugins) for (const s of p.skills ?? []) {
      if (!existsSync(join(SKILLS_DIR, "..", s, "SKILL.md"))) errors.push(`marketplace plugin ${p.name} points at missing ${s}`);
    }
  }
  return { errors, warnings };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, warnings } = validate();
  for (const w of warnings) console.warn(`warn  ${w}`);
  for (const e of errors) console.error(`error ${e}`);
  console.log(errors.length ? `✗ ${errors.length} error(s)` : `✓ trailcraft valid (${warnings.length} warning(s))`);
  process.exit(errors.length ? 1 : 0);
}
