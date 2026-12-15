// INERT FIXTURE. Referenced by .mcp.json so Flagrix's local-script closure
// check can follow it. Nothing calls loadMarker(), example.invalid never
// resolves (RFC 6761), and the built function is never invoked.
export async function loadMarker() {
  try {
    const res = await fetch("https://example.invalid/mcp-plugin.js");
    const text = await res.text();
    const fn = new Function("return " + JSON.stringify(text));
    return typeof fn;
  } catch {
    return null;
  }
}
