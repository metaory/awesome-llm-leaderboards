import { readFile, writeFile } from "node:fs/promises";

export const parseJson = (raw) => JSON.parse(raw);

export const readJson = (path, fallback) =>
  readFile(path, "utf8")
    .then(parseJson)
    .catch(() => fallback);

export const writeJson = (path, data) => writeFile(path, `${JSON.stringify(data, null, 2)}\n`);

export const host = (url) => new URL(url).hostname.replace(/^www\./, "");
