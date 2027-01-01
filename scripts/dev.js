import { spawn } from "node:child_process";
import { watch } from "node:fs";

const collect = () =>
  new Promise((resolve) => {
    spawn("pnpm", ["collect"], { stdio: "inherit", env: process.env }).on("exit", resolve);
  });

const debounce = (fn, ms) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
};

let tail = collect();

const schedule = debounce(() => {
  tail = tail.then(collect);
}, 300);

watch("collection.json", schedule);
spawn("vite", { stdio: "inherit" });
