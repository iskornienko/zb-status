import { build, context } from "esbuild";
import { cpSync, rmSync } from "node:fs";
rmSync("dist", { recursive: true, force: true });
cpSync("demo", "dist", { recursive: true });

const config = {
  entryPoints: ["src/app.js"],
  bundle: true,
  format: "esm",
  outfile: "dist/app.js",
};
await build(config);
if (process.argv.includes("--serve")) {
  const server = await context(config);
  await server.serve({ servedir: "dist", host: "127.0.0.1", port: 4173 });
  console.log("http://127.0.0.1:4173");
}
