import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
  const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
  let content = render();
  // SSR imports point at source images; use the exact assets from this build.
  for (const [source, asset] of Object.entries(manifest)) {
    if (source.startsWith("src/assets/")) {
      content = content.replaceAll(`/${source}`, `./${asset.file}`);
    }
  }
  if (content.includes("/src/assets/")) throw new Error("An image was not mapped to its production asset.");
  const template = await readFile("dist/index.html", "utf8");
  if (!template.includes('<div id="root"></div>')) throw new Error("Missing prerender mount point.");

  // Compute strict SHA-256 CSP hash for the inline head intro-pending script
  const inlineScriptMatch = template.match(/<script>([\s\S]*?)<\/script>/);
  const inlineHash = inlineScriptMatch
    ? `'sha256-${createHash("sha256").update(inlineScriptMatch[1], "utf8").digest("base64")}'`
    : "";

  const jsonLdMatch = template.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  const jsonLdHash = jsonLdMatch
    ? `'sha256-${createHash("sha256").update(jsonLdMatch[1], "utf8").digest("base64")}'`
    : "";

  const cspDirectives = [
    "default-src 'self'",
    `script-src 'self' ${inlineHash} ${jsonLdHash}`.trim(),
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' mailto:",
    "upgrade-insecure-requests",
  ].join("; ");

  const cspMeta = `<meta http-equiv="Content-Security-Policy" content="${cspDirectives}" />`;
  const withCsp = template.replace("<head>", `<head>\n  ${cspMeta}`);

  await writeFile("dist/index.html", withCsp.replace('<div id="root"></div>', `<div id="root">${content}</div>`));
  console.log("Prerendered portfolio content and injected strict CSP into dist/index.html.");
} finally {
  await server.close();
}
