import { a as e, c as t } from "./accessStore-B-KL1JMy.js";
import { n } from "./playerStore-BIAxWcUv.js";
var r = 0, i = 0, a = 0, o = null;
function c(e) {
  let n = Date.now();
  a && (r += Math.min(n - a, 6e5)), a = e ? n : 0
}
async function u() {
  c(!!a);
  let { key: o, status: l } = t.getState();
  if (!o || l !== `ok` || !r && !i) return;
  let u = { listenMs: Math.round(r), plays: i };
  r = 0, i = 0;
  try {
    await e("/v1/usage", o, { body: u })
  } catch { r += u.listenMs, i += u.plays }
}
function d() {
  let t = (e, t) => {
      let n = e === "playing";
      n !== !!a && c(n), n && t && t !== o && (i += 1, o = t)
    },
    r = n.getState();
  t(r.status, r.currentTrack?.id ?? null), n.subscribe((n, r) => {
    (n.status !== r.status || n.currentTrack?.id !== r.currentTrack?.id) && t(n.status, n.currentTrack?.id ?? null)
  }), setInterval(() => void u(), 3e5), document.addEventListener("visibilitychange", () => {
    document.visibilityState === "hidden" && u()
  })
}
export { d as startUsageReports };
