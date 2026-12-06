import { a as e } from "./rolldown-runtime-B0Z9INg1.js";
import { o as t } from "./storage-4d__Tfj_.js";
import { Yn as n, or as r, rr as i, yn as a } from "./api-DjjkVni7.js";
import { Rt as o, p as s } from "./localSongs-D4PWm8Ls.js";
import { c, d as l, f as u, h as d, l as f, m as p } from "./index-BVCYeV0Z.js";
var m = e(t(), 1), h = e(r(), 1), g = o();
function _() {
  let { t } = s(),
    r = i(),
    o = c(),
    _ = o.currentTrack,
    y = a(_?.coverUrl),
    b = o.status === "playing";
  (0, m.useEffect)(() => {
    let n = null;
    return navigator.wakeLock?.request("screen").then(e => n = e).catch(() => {}), () => void n?.release().catch(() => {})
  }, []);
  let x = "flex items-center justify-center rounded-[28px] bg-white/10 active:bg-white/25 active:scale-[0.97] transition-all border-none text-white cursor-pointer";
  return (0, h.createPortal)((0, g.jsxs)("div", {
    className: "fixed inset-0 z-[90] flex flex-col bg-black text-white p-[20px] pt-[calc(env(safe-area-inset-top)+16px)] pb-[calc(env(safe-area-inset-bottom)+20px)] gap-[18px]",
    style: { fontFamily: "var(--font-inter), sans-serif" },
    children: [
      (0, g.jsxs)("div", {
        className: "flex items-center gap-[16px]",
        children: [
          y ? (0, g.jsx)("img", {
            src: y,
            alt: ``,
            className: "h-[84px] w-[84px] rounded-[14px] object-cover"
          }) : (0, g.jsx)("div", {
            className: "h-[84px] w-[84px] rounded-[14px] bg-white/10"
          }),
          (0, g.jsxs)("div", {
            className: "min-w-0 flex-1",
            children: [
              (0, g.jsx)(`p`, {
                className: "m-0 truncate text-[26px] font-[800]",
                children: _?.title ?? t("ui.nothing_playing")
              }),
              (0, g.jsx)(`p`, {
                className: "m-0 truncate text-[18px] text-white/60",
                children: _?.artists ?? ``
              })
            ]
          }),
          (0, g.jsx)("button", {
            type: "button",
            "aria-label": t("ui.leave_car_mode"),
            onClick: () => r(-1),
            className: x + " h-[64px] w-[64px] rounded-full",
            children: (0, g.jsx)(n, { size: 30 })
          })
        ]
      }),
      (0, g.jsx)("button", {
        type: "button",
        "aria-label": t(e(b ? 405 : 419)),
        onClick: () => f.togglePlayPause(),
        className: x + " flex-1 bg-white/15",
        children: (0, g.jsx)(b ? d : p, { size: 120 })
      }),
      (0, g.jsxs)("div", {
        className: "flex h-[34%] gap-[18px]",
        children: [
          (0, g.jsx)("button", {
            type: "button",
            "aria-label": t("ui.previous"),
            onClick: () => f.skipPrevious(),
            className: x + " flex-1",
            children: (0, g.jsx)(l, { size: 80 })
          }),
          (0, g.jsx)("button", {
            type: "button",
            "aria-label": t("ui.next"),
            onClick: () => f.skipNext(),
            className: x + " flex-1",
            children: (0, g.jsx)(u, { size: 80 })
          })
        ]
      })
    ]
  }), document.body)
}
export { _ as default };
