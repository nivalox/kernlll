import { r as e } from "./rolldown-runtime-B0Z9INg1.js";
import { n as t, t as n } from "./dist-BNDKKBMl.js";
var r = e({
    haptic: () => l,
    hapticTap: () => u,
    startPressHaptics: () => d
  }),
  a = t("KernlHaptics");
var s = 0;
function l(e = "light") {
  if (!n.isNativePlatform()) return;
  let r = Date.now();
  r - s < 40 || (s = r, a.tap({ kind: e }).catch(() => undefined))
}
function u() {
  l("light")
}
function d() {
  n.isNativePlatform() && document.addEventListener("click", t => {
    let r = t.target?.closest?.("button, a[href], [role='button'], [role='tab'], [role='switch'], [role='menuitem'], [role='option'], input[type='checkbox'], select");
    if (!r || r.disabled) return;
    let i = r.getAttribute("role");
    l(i === "switch" || i === "tab" || i === "option" || r.tagName === "SELECT" || r.type === "checkbox" ? "selection" : "light")
  }, { capture: true, passive: true })
}
export { u as n, r, l as t };
