import "./style.css";
import gradientGL from "gradient-gl";
import { mount } from "svelte";
import App from "./App.svelte";

gradientGL("c4.8086");

const base = import.meta.env.BASE_URL;
const asset = (path) => `${base}${String(path).replace(/^\//, "")}`;

const catalog = (
  (await fetch(asset("data/sources.json")).then((r) => r.ok && r.json())) || []
).filter((item) => item.enable !== false);

mount(App, {
  target: document.getElementById("app"),
  props: { catalog },
});
