import assert from "node:assert/strict";
import { test } from "node:test";
import { buildMarketplace, hashFiles, parseFrontmatter } from "../scripts/lib.mjs";
import { validate } from "../scripts/validate.mjs";

test("parseFrontmatter reads top-level keys and one nested map", () => {
  const fm = parseFrontmatter(`---\nname: flint\ndescription: Turn an idea: into a plan.\nmetadata:\n  version: "0.1.0"\n  requires: trailcard\n---\n# Body\n`);
  assert.equal(fm.name, "flint");
  assert.equal(fm.description, "Turn an idea: into a plan.");
  assert.deepEqual(fm.metadata, { version: "0.1.0", requires: "trailcard" });
});

test("parseFrontmatter returns null without frontmatter", () => {
  assert.equal(parseFrontmatter("# no frontmatter"), null);
});

test("hashFiles is order-independent and content-sensitive", () => {
  const a = [["b.md", Buffer.from("2")], ["a.md", Buffer.from("1")]];
  assert.equal(hashFiles(a), hashFiles([...a].reverse()));
  assert.notEqual(hashFiles(a), hashFiles([["a.md", Buffer.from("1")], ["b.md", Buffer.from("3")]]));
});

test("buildMarketplace ships a bundle plus one plugin per skill", () => {
  const m = buildMarketplace(
    { marketplace: { name: "t", description: "d", owner: { name: "o" } }, skills: [{ name: "x" }, { name: "y" }] },
    { y: { description: "Does y. More.", metadata: { requires: "x", version: "1.0.0" } } },
  );
  assert.deepEqual(m.plugins.map((p) => p.name), ["trailcraft", "x", "y"]);
  assert.deepEqual(m.plugins[0].skills, ["./skills/x", "./skills/y"]);
  assert.equal(m.plugins[2].description, "Does y. Requires: x.");
  assert.equal(m.plugins[2].version, "1.0.0");
});

test("this checkout validates", () => {
  const { errors } = validate();
  assert.deepEqual(errors, []);
});
