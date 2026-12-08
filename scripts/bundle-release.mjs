import fs from "node:fs/promises";
import path from "node:path";
import { build } from "esbuild";
import { pathToFileURL } from "node:url";

const root = path.resolve(process.env.ASINA_DEPLOY_DIR || "site-release-i03c");
const output = path.join(root, "assets", "bundles");
const { restoredGuides } = await import(pathToFileURL(path.join(root, "restored-guides.js")));
const staticPaths = new Set(["/countertops/", "/project-supply-importer-resources/", ...restoredGuides.map(guide => guide.path)]);
const result = await build({
  entryPoints: [path.join(root, "app.js"), path.join(root, "static-page.js")],
  outdir: output,
  entryNames: "[name]-[hash]",
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  metafile: true,
});
const bundles = new Map(Object.entries(result.metafile.outputs)
  .filter(([, details]) => details.entryPoint)
  .map(([file, details]) => [path.basename(details.entryPoint), "/assets/bundles/" + path.basename(file)]));
for (const entry of await fs.readdir(root, { withFileTypes: true, recursive: true })) {
  if (!entry.isFile() || entry.name !== "index.html") continue;
  const file = path.join(entry.parentPath, entry.name);
  const original = await fs.readFile(file, "utf8");
  const route = "/" + path.relative(root, entry.parentPath).split(path.sep).join("/") + "/";
  const useStaticPage = staticPaths.has(route) && original.includes('<main id="main-content">');
  const src = bundles.get(useStaticPage ? "static-page.js" : "app.js");
  const updated = original.replace(/(<script type="module" src=")\/app\.js("><\/script>)/, `$1${src}$2`);
  if (updated !== original) await fs.writeFile(file, updated);
}
