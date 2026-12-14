import assert from "node:assert/strict";
import { test } from "node:test";
import { melding } from "./wiki-eis.mjs";

test("code zonder regel is rood", () => {
  for (const pad of ["plugins/github/.mcp.json", "plugins/vercel/skills/a/SKILL.md", ".claude-plugin/marketplace.json"]) assert.ok(melding([pad], ""), pad);
});

test("verwijzing of reden is goed", () => {
  for (const t of ["wiki: novachat#123", "uitleg\nWiki: niet nodig, alleen een typfout\n"]) {
    assert.equal(melding([["plugins/github/.mcp.json", "plugins/vercel/skills/a/SKILL.md", ".claude-plugin/marketplace.json"][0]], t), null, t);
  }
});

test("zonder reden of nummer is rood", () => {
  for (const t of ["wiki: niet nodig", "wiki: niet nodig,\nvolgende zin", "wiki: komt nog", "wiki:"]) {
    assert.ok(melding([["plugins/github/.mcp.json", "plugins/vercel/skills/a/SKILL.md", ".claude-plugin/marketplace.json"][0]], t), t);
  }
});

test("de rest hoeft niets", () => {
  for (const pad of ["README.md", ".github/workflows/secrets.yml", "scripts/wiki-eis.mjs"]) assert.equal(melding([pad], ""), null, pad);
});
