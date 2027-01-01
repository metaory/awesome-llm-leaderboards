import { readFile, writeFile } from "node:fs/promises";
import { readJson, host } from "./util.js";

const [items, sources, readme] = await Promise.all([
  readJson("collection.json", []),
  readJson("public/data/sources.json", []),
  readFile("README.md", "utf8"),
]);

const byId = Object.fromEntries(sources.map((item) => [item.id, item]));
const label = (item) => item.name || byId[item.id]?.name || host(item.url);

const lines = [...items]
  .sort((a, b) => label(a).localeCompare(label(b)))
  .map((item) => {
    const description = item.description || byId[item.id]?.description || "";
    return `- [${label(item)}](${item.url})${description ? ` - ${description}` : ""}`;
  });

const block = `<!-- BEGIN LIST -->\n\n## Sources\n\n${lines.join("\n")}\n\n<!-- END LIST -->`;

const next = readme.replace(/<!-- BEGIN LIST -->[\s\S]*<!-- END LIST -->/, block);

await writeFile("README.md", next);
console.log(`Wrote ${lines.length} sources to README`);
