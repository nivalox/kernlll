import { Rt as e } from "./localSongs-D4PWm8Ls.js";
var t = e();
function i({
  icon: e,
  title: n,
  children: i,
  action: a
}) {
  return (0, t.jsxs)("div", {
    className: "mt-[28px] flex flex-col items-center gap-[10px] px-[12px] text-center",
    children: [
      (0, t.jsx)(`span`, {
        className: "flex h-[64px] w-[64px] items-center justify-center rounded-full bg-bg-elevated text-text-secondary",
        children: e
      }),
      (0, t.jsx)(`p`, {
        className: `m-0 text-[17px] font-[600] text-text-primary`,
        children: n
      }),
      i && (0, t.jsx)(`p`, {
        className: `m-0 max-w-[300px] text-[14px] leading-[1.45] text-text-tertiary`,
        children: i
      }),
      a
    ]
  })
}
export { i as t };
