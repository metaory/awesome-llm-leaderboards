import { readJson } from "./util.js";

const tags = new Set([
  "benchmarks",
  "calculator",
  "catalog",
  "coding",
  "comparison",
  "leaderboard",
  "pricing",
]);

const items = await readJson("collection.json", null);
if (!Array.isArray(items)) throw new Error("collection.json must be an array");

const required = ["id", "url", "tags"];

const invalid = items.find(
  (item) =>
    required.some((key) => !item[key]) ||
    !Array.isArray(item.tags) ||
    !item.tags.length ||
    !item.url.startsWith("https://") ||
    item.tags.some((t) => !tags.has(t)) ||
    (item.wait != null && typeof item.wait !== "number"),
);

const dupId = items.find((item, i) => items.findIndex((o) => o.id === item.id) !== i)?.id;
const dupUrl = items.find((item, i) => items.findIndex((o) => o.url === item.url) !== i)?.url;

const error =
  (invalid && `Invalid record: ${invalid.id}`) ||
  (dupId && `Duplicate ID: ${dupId}`) ||
  (dupUrl && `Duplicate URL: ${dupUrl}`);

if (error) throw new Error(error);
console.log(`Validated ${items.length} sources`);
