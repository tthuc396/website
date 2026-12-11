import fs from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { build } from "esbuild";
import { pathToFileURL } from "node:url";

const root = path.resolve(process.env.ASINA_DEPLOY_DIR || "site-release-i03c");
const output = path.join(root, "assets", "bundles");
const { restoredGuides } = await import(pathToFileURL(path.join(root, "restored-guides.js")));
const staticPaths = new Set(["/countertops/", "/project-supply-importer-resources/", "/custom-furniture-packages/", ...restoredGuides.map(guide => guide.path)]);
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

const stylesheetPaths = new Map();
for (const source of ["/base.css", "/assets/fonts.css", "/guide-topics.css"]) {
  const filename = path.basename(source, ".css");
  let css = await fs.readFile(path.join(root, source.slice(1)), "utf8");
  if (source === "/assets/fonts.css") {
    // Both stylesheets are published in /assets/bundles; fonts remain in /assets.
    css = css.replace(/(url\(\s*["']?)\.\//g, "$1../");
  }
  const hash = createHash("sha256").update(css).digest("hex").slice(0, 16);
  const outputName = `${filename}-${hash}.css`;
  await fs.writeFile(path.join(output, outputName), css);
  stylesheetPaths.set(source, "/assets/bundles/" + outputName);
}

for (const entry of await fs.readdir(root, { withFileTypes: true, recursive: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
  const file = path.join(entry.parentPath, entry.name);
  const original = await fs.readFile(file, "utf8");
  const route = "/" + path.relative(root, entry.parentPath).split(path.sep).join("/") + "/";
  const useStaticPage = staticPaths.has(route) && original.includes('<main id="main-content">');
  const src = bundles.get(useStaticPage ? "static-page.js" : "app.js");
  const updated = original
    .replace(/(<script type="module" src=")\/app\.js("><\/script>)/, `$1${src}$2`)
    .replace(/(<link\b[^>]*\bhref=")([^"]+)(")/g,
      (link, before, stylesheet, after) =>
        stylesheetPaths.has(stylesheet)
          ? before + stylesheetPaths.get(stylesheet) + after
          : link);
  if (updated !== original) await fs.writeFile(file, updated);
}
