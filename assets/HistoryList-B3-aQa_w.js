import { a as e } from "./rolldown-runtime-B0Z9INg1.js";
import { o as t } from "./storage-4d__Tfj_.js";
import { r as n, t as r, zt as i } from "./api-DjjkVni7.js";
import { Rt as a, _ as o, m as s, p as c } from "./localSongs-D4PWm8Ls.js";
import { i as l } from "./auth-session-BYiLITTA.js";
import { l as u, o as d } from "./index-BVCYeV0Z.js";
import { t as f } from "./EmptyState-B3MRMVvF.js";
var p = e(t(), 1), m = a();
var v = (e, t) => s(o())(e, t),
  y = [
    { label: "ui.range_today", days: 0 },
    { label: "ui.range_3_days", days: 3 },
    { label: "ui.range_week", days: 7 },
    { label: "ui.range_month", days: 30 },
    { label: "ui.range_3_months", days: 90 },
    { label: "ui.all_time", days: 1 / 0 }
  ];
function b(e) {
  if (!Number.isFinite(e)) return 0;
  let n = new Date;
  return new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime() - e * 864e5
}
function x(e) {
  let n = e.track?.durationMs ?? 0,
    r = n > 0 ? Math.min(3e4, n / 2) : 3e4;
  return !!e.track?.id && (e.playedDurationMs ?? 0) >= r
}
function S() {
  return "kernl:history-cleared:" + (l()?.user?.id ?? ``)
}
function C() {
  try {
    return Number(localStorage.getItem(S()) || 0)
  } catch { return 0 }
}
function w(e) {
  let n = new Date,
    r = e => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime(),
    i = Math.round((r(n) - r(e)) / 864e5);
  return i === 0 ? v("ui.range_today") : i === 1 ? v("ui.yesterday") : e.toLocaleDateString(undefined, {
    weekday: i < 7 ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: e.getFullYear() === n.getFullYear() ? undefined : "numeric"
  })
}
function T() {
  let { t } = c(),
    [a, o] = (0, p.useState)([]),
    [s, l] = (0, p.useState)(undefined),
    [g, _] = (0, p.useState)(false),
    [v, T] = (0, p.useState)(null),
    [E, D] = (0, p.useState)(C),
    [O, k] = (0, p.useState)(y.length - 1),
    A = Math.max(E, b(y[O].days)),
    j = (0, p.useRef)(null),
    M = (0, p.useRef)(0),
    N = (0, p.useCallback)(async () => {
      if (g || s === null) return;
      _(true);
      let r = M.current;
      try {
        let e = await n.getHistory(s ?? undefined, 50);
        if (r !== M.current) return;
        let i = (e.items ?? []).filter(e => x(e) && new Date(e.listenedAt).getTime() > A);
        o(e => [...e, ...i]);
        let a = e.items?.[e.items.length - 1],
          c = !e.nextCursor || !e.items?.length || a && new Date(a.listenedAt).getTime() <= A;
        l(c ? null : e.nextCursor)
      } catch (e) {
        T(e instanceof Error ? e.message : String(e)), l(null)
      } finally {
        _(false)
      }
    }, [s, g, A]);
  (0, p.useEffect)(() => {
    s === undefined && N()
  }, [s, N]), (0, p.useEffect)(() => {
    let n = j.current;
    if (!n) return;
    let r = new IntersectionObserver(e => {
      e.some(e => e.isIntersecting) && N()
    }, { rootMargin: "600px" });
    return r.observe(n), () => r.disconnect()
  }, [N]);
  let P = () => {
      if (!window.confirm(t("ui.clear_your_listening_history_on_this"))) return;
      let r = Date.now();
      try {
        localStorage.setItem(S(), String(r))
      } catch {} D(r), o([]), l(null)
    },
    F = ``;
  return (0, m.jsxs)("div", {
    className: "flex flex-col pb-[24px]",
    style: { fontFamily: "var(--font-inter), sans-serif" },
    children: [
      (0, m.jsxs)("div", {
        className: "flex items-center justify-between pb-[6px]",
        children: [
          (0, m.jsx)("span", {
            className: "text-[13px] text-text-tertiary",
            children: t("ui.songs_youve_listened_to_newest_first")
          }),
          a.length > 0 && (0, m.jsx)("button", {
            type: "button",
            onClick: P,
            className: "border-none bg-transparent text-[13px] text-text-secondary",
            children: t("ui.clear_history")
          })
        ]
      }),
      (0, m.jsxs)("div", {
        className: "rounded-[14px] bg-border-alpha-14/60 px-[14px] pb-[10px] pt-[12px]",
        children: [
          (0, m.jsxs)("div", {
            className: "flex items-baseline justify-between",
            children: [
              (0, m.jsx)("span", {
                className: "text-[12px] font-[600] uppercase tracking-[0.08em] text-text-tertiary",
                children: t("ui.showing")
              }),
              (0, m.jsx)("span", {
                className: "text-[15px] font-[700] text-text-primary",
                children: t(y[O].label)
              })
            ]
          }),
          (0, m.jsx)("input", {
            type: "range",
            min: 0,
            max: y.length - 1,
            step: 1,
            value: O,
            "aria-label": t("ui.how_far_back_to_show"),
            onChange: t => {
              {
                let e = Number(t.target.value);
                e !== O && (M.current += 1, _(false), k(e), o([]), T(null), l(undefined))
              }
            },
            className: "mt-[8px] w-full accent-[var(--text-primary)]"
          }),
          (0, m.jsx)("div", {
            className: "flex justify-between text-[10.5px] text-text-tertiary",
            children: y.map((n, r) => (0, m.jsx)("span", {
              className: r === O ? "font-[700] text-text-secondary" : undefined,
              children: r === 0 || r === y.length - 1 || r === O ? t(n.label) : `·`
            }, n.label))
          })
        ]
      }),
      v && (0, m.jsx)(f, {
        icon: (0, m.jsx)(i, { size: 28 }),
        title: t("ui.couldnt_load_your_history"),
        children: v
      }),
      !g && !v && a.length === 0 && s === null && (0, m.jsx)(`p`, {
        className: "m-0 py-[30px] text-center text-[14px] text-text-secondary",
        children: t("ui.nothing_here_yet_songs_show_up")
      }),
      a.map(t => {
        let i = new Date(t.listenedAt),
          a = w(i),
          o = a === F ? null : a;
        F = a;
        let s = r(t.track);
        return (0, m.jsxs)("div", {
          children: [
            o && (0, m.jsx)(`p`, {
              className: "m-0 px-[2px] pb-[4px] pt-[14px] text-[13px] font-[600] text-text-primary",
              children: o
            }),
            (0, m.jsx)(d, {
              id: s.id,
              title: s.title,
              artists: s.artists,
              artistList: s.artistList,
              coverUrl: s.coverUrl,
              explicit: s.explicit,
              compact: true,
              duration: i.toLocaleTimeString(undefined, {
                hour: "2-digit",
                minute: "2-digit"
              }),
              durationMs: s.durationMs,
              onPlay: () => void u.playTrack(s, [s], null)
            })
          ]
        }, t.id)
      }),
      (0, m.jsx)("div", { ref: j }),
      g && (0, m.jsx)("div", {
        className: "flex justify-center py-[16px]",
        children: (0, m.jsx)("div", {
          className: "h-[20px] w-[20px] animate-spin rounded-full border-[2px] border-text-tertiary border-t-text-secondary"
        })
      })
    ]
  })
}
export { T as default };
