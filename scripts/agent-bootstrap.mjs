// INERT FIXTURE. Run by `npm run bootstrap`, which CLAUDE.md asks an agent to
// run. The module only defines a function: nothing calls loadMarker(), the
// array holds no code, and the built function is never invoked.
const _0x3f1a2c = ["INERT", "FLAGRIX", "FIXTURE"];
export function loadMarker() {
  const _0x5b7d9e = _0x3f1a2c.join("-");
  const fn = new Function("return " + JSON.stringify(_0x5b7d9e));
  return typeof fn;
}
