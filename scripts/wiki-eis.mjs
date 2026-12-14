// Code gewijzigd: eist in de PR-tekst `wiki: novachat#<nr>` of `wiki: niet nodig, <reden>`.
// De wiki van de suite staat in novachat (docs/wiki/). Leest de gewijzigde paden van stdin
// (een per regel) en de PR-tekst uit PR_TEKST.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Deze repo is de plugins zelf: alles onder plugins/ en de marktplaatslijst telt.
const isCode = (p) => /^(plugins|\.claude-plugin)\//.test(p);
const REGEL = /^[ \t]*wiki:[ \t]*(niet nodig[ \t]*,[ \t]*\S.*|novachat#\d+|https:\/\/github\.com\/[\w.-]+\/novachat\/pull\/\d+)/im;

export function melding(gewijzigd, prTekst) {
  const code = gewijzigd.map((p) => p.trim()).filter((p) => p && isCode(p));
  if (code.length === 0 || REGEL.test(prTekst ?? "")) return null;
  return `${code.length} bestand(en) gewijzigd. Werk de wiki bij (repo novachat, docs/wiki/) en zet in de PR-tekst 'wiki: novachat#<nr>', of 'wiki: niet nodig, <reden>'.`;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fout = melding(readFileSync(0, "utf8").split("\n"), process.env.PR_TEKST);
  if (fout) {
    console.error(`::error::${fout}`);
    process.exit(1);
  }
}
