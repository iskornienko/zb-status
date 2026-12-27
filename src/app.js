import example from "../examples/input.json";
import { analyze } from "./core.js";
import { controls, display } from "./view.js";
const $ = (q) => document.querySelector(q);
const editor = $("textarea"),
  main = $("main"),
  tools = $("#tools"),
  status = $("output");
let result;
function run() {
  try {
    const data = JSON.parse(editor.value);
    result = analyze(data);
    status.textContent = display(main, tools, result);
    return true;
  } catch (e) {
    status.textContent = "Check input · " + e.message;
    result = null;
    return false;
  }
}
function load(data) {
  editor.value = JSON.stringify(data, null, 2);
  run();
}
controls(tools, run, load);
$("#apply").onclick = () => run();
$("#reset").onclick = () => load(example);
$("#download").onclick = () => {
  if (!run()) return;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(result, null, 2)], { type: "application/json" }),
  );
  a.download = "result.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
load(example);
