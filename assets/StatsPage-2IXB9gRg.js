import { a as e } from "./rolldown-runtime-B0Z9INg1.js";
import { o as t } from "./storage-4d__Tfj_.js";
import { At as n, Kn as r, fn as i, j as a, r as o, rr as s, t as c } from "./api-DjjkVni7.js";
import { E as l, Rt as u, p as d } from "./localSongs-D4PWm8Ls.js";
import { l as f, m as p, n as m, r as h, u as g } from "./index-BVCYeV0Z.js";
import { t as _ } from "./EmptyState-B3MRMVvF.js";
var v = e(t(), 1),
  b = { month: 28, half: 182, year: 365, all: null },
  x = 864e5;
function C(e, t, n = Date.now()) {
  let i = b[t];
  if (i === null) return e;
  let a = n - i * x;
  return e.filter(e => (Date.parse(e.listenedAt) || 0) >= a)
}
function w(e) {
  let n = new Date(e);
  return n.getFullYear() + `-` + n.getMonth() + `-` + n.getDate()
}
function T(e) {
  let n = new Map,
    r = new Map,
    i = new Map,
    a = new Map,
    o = Array(24).fill(0),
    s = Array(7).fill(0),
    c = new Set,
    l = 0,
    u = 1 / 0,
    d = null,
    f = 0;
  for (let p of e) {
    if (!p.track?.id) continue;
    let e = Date.parse(p.listenedAt) || 0,
      m = Math.max(0, p.playedDurationMs || 0) / 6e4;
    l += m;
    let h = n.get(p.track.id) ?? {
      track: p.track,
      plays: 0,
      minutes: 0
    };
    p.skipped || (h.plays += 1), h.minutes += m, n.set(p.track.id, h);
    for (let e of p.track.artists ?? []) {
      let n = e.id && e.id !== "unknown" ? e.id : "name:" + e.name,
        i = r.get(n) ?? {
          id: e.id,
          name: e.name,
          plays: 0,
          minutes: 0,
          coverUrl: p.track.cover?.url
        };
      p.skipped || (i.plays += 1), i.minutes += m, r.set(n, i)
    }
    if (p.skipped) {
      {
        let e = i.get(p.track.id) ?? {
          track: p.track,
          skips: 0
        };
        e.skips += 1, i.set(p.track.id, e)
      }
    }
    if (p.loopCount > 0) {
      let e = a.get(p.track.id) ?? {
        track: p.track,
        loops: 0
      };
      e.loops += p.loopCount, a.set(p.track.id, e)
    }
    if (e > 0) {
      let n = new Date(e);
      o[n.getHours()] += m, s[n.getDay()] += m, c.add(w(e)), e < u && (u = e, d = p.track), f = Math.max(f, e)
    }
  }
  let p = 0;
  if (c.size > 0 && Number.isFinite(u)) {
    {
      let e = 0;
      for (let n = new Date(u).setHours(12, 0, 0, 0); n <= f + x; n += x) c.has(w(n)) ? (e += 1, p = Math.max(p, e)) : e = 0
    }
  }
  let m = (e, n) => n.plays - e.plays || n.minutes - e.minutes,
    h = [...i.values()].sort((e, n) => n.skips - e.skips)[0],
    g = [...a.values()].sort((e, n) => n.loops - e.loops)[0];
  return {
    minutes: Math.round(l),
    plays: e.filter(e => !e.skipped).length,
    uniqueSongs: n.size,
    uniqueArtists: r.size,
    topSongs: [...n.values()].filter(e => e.plays > 0).sort(m).slice(0, 10),
    topArtists: [...r.values()].filter(e => e.name && e.name !== "Unknown Artist").sort((e, n) => n.minutes - e.minutes).slice(0, 10),
    byHour: o,
    byWeekday: s,
    longestStreakDays: p,
    mostSkipped: h && h.skips >= 2 ? h : null,
    mostReplayed: g ?? null,
    firstSong: d,
    daysCovered: Number.isFinite(u) ? Math.max(1, Math.ceil((f - u) / x)) : 0
  }
}
var E = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
function D(e) { let t = O; 
  let n = e.byHour.indexOf(Math.max(...e.byHour)),
    r = E[e.byWeekday.indexOf(Math.max(...e.byWeekday))],
    i = e => `` + (e % 12 == 0 ? 12 : e % 12) + (e < 12 ? `am` : `pm`),
    a = i(n) + `–` + i((n + 1) % 24),
    o = "All-day listener";
  return o = t(n >= 22 || n < 4 ? 476 : n < 9 ? 456 : n >= 17 ? 436 : n >= 12 ? 488 : 420), {
    title: o,
    detail: "You listen most around " + a + ", and " + r + "s are your biggest day."
  }
}
function k(e, t, n = Date.now()) {
  let i = e.map(e => ({
    at: Date.parse(e.listenedAt) || 0,
    minutes: Math.max(0, e.playedDurationMs || 0) / 6e4
  }));
  if (t === "month") {
    let e = new Date(n);
    e.setHours(0, 0, 0, 0);
    let t = Array.from({ length: 28 }, (t, n) => {
      let a = new Date(e.getTime() - (27 - n) * x);
      return {
        from: a.getTime(),
        label: a.toLocaleDateString(undefined, {
          day: "numeric",
          month: "short"
        }),
        minutes: 0
      }
    });
    for (let { at: e, minutes: n } of i) {
      let i = Math.floor((e - t[0].from) / x);
      i >= 0 && i < t.length && (t[i].minutes += n)
    }
    return t.map(({ label: e, minutes: t }) => ({
      label: e,
      minutes: t
    }))
  }
  if (t === "half" || t === "year") {
    let e = t === "half" ? 26 : 52,
      a = n,
      o = Array.from({ length: e }, (t, n) => {
        let o = a - (e - n) * 7 * x;
        return {
          from: o,
          label: new Date(o).toLocaleDateString(undefined, {
            day: "numeric",
            month: "short"
          }),
          minutes: 0
        }
      });
    for (let { at: e, minutes: t } of i) {
      let n = Math.floor((e - o[0].from) / (7 * x));
      n >= 0 && n < o.length && (o[n].minutes += t)
    }
    return o.map(({ label: e, minutes: t }) => ({
      label: e,
      minutes: t
    }))
  }
  let a = new Map;
  for (let { at: e, minutes: t } of i) {
    if (!e) continue;
    let n = new Date(e),
      i = n.getFullYear() + `-` + n.getMonth(),
      o = a.get(i) ?? {
        label: n.toLocaleDateString(undefined, {
          month: "short",
          year: "2-digit"
        }),
        minutes: 0,
        order: n.getFullYear() * 12 + n.getMonth()
      };
    o.minutes += t, a.set(i, o)
  }
  return [...a.values()].sort((e, t) => e.order - t.order).map(({
    label: e,
    minutes: t
  }) => ({ label: e, minutes: t }))
}
var A = u();
function P({
  value: e,
  duration: t = 1100,
  format: n = e => e.toLocaleString()
}) {
  let r = g(),
    [i, a] = (0, v.useState)(r ? e : 0),
    o = (0, v.useRef)(0);
  return (0, v.useEffect)(() => {
    if (r || typeof requestAnimationFrame != `function`) {
      a(e);
      return
    }
    let n = performance.now(),
      i = o.current,
      s = 0,
      c = r => {
        let u = Math.min(1, (r - n) / t), d = 1 - (1 - u) ** 3;
        a(Math.round(i + (e - i) * d)), u < 1 ? s = requestAnimationFrame(c) : o.current = e
      };
    return s = requestAnimationFrame(c), () => cancelAnimationFrame(s)
  }, [e, t, r]), (0, A.jsx)(A.Fragment, {
    children: n(i)
  })
}
function F({ value: e, options: t, onChange: n }) {
  return (0, A.jsx)("div", {
    className: "relative flex rounded-full bg-border-alpha-14 p-[4px]",
    children: t.map(t => (0, A.jsxs)(`button`, {
      type: "button",
      onClick: () => n(t.id),
      className: `relative flex-1 h-[34px] rounded-full border-none bg-transparent text-[13px] font-[600] cursor-pointer transition-colors duration-200 ` + (e === t.id ? `text-bg-primary` : `text-text-secondary`),
      children: [
        e === t.id && (0, A.jsx)(l.span, {
          layoutId: `stats-period-pill`,
          className: "absolute inset-0 rounded-full bg-text-primary",
          transition: {
            type: "spring",
            stiffness: 480,
            damping: 36
          }
        }),
        (0, A.jsx)(`span`, {
          className: "relative",
          children: t.label
        })
      ]
    }, t.id))
  })
}
function I() {
  let t = a(8);
  return (0, A.jsx)(`div`, {
    ref: t,
    className: "pointer-events-none absolute inset-x-[18px] bottom-[18px] flex h-[54px] items-end justify-between opacity-35",
    "aria-hidden": "true",
    children: Array.from({ length: 36 }, (t, n) => {
      let i = Math.min(7, Math.round(Math.abs(n - 35 / 2) / (35 / 2) * 7));
      return (0, A.jsx)(`span`, {
        className: "block h-full w-[3px] origin-bottom rounded-full bg-white",
        style: {
          transform: "scaleY(var(--lv" + i + `, 0.3))`,
          willChange: "transform"
        }
      }, n)
    })
  })
}
function L({
  cover: e,
  periodLabel: t,
  minutes: n,
  type: r
}) {
  let { t: o } = d(),
    s = h(e),
    c = m(`#c026d3`, s?.vivid, 60),
    u = m("#6d28d9", s?.base, 55),
    f = m(`#f59e0b`, s?.vivid, 40);
  return (0, A.jsxs)(l.div, {
    initial: { opacity: 0, y: 16, scale: .98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: {
      duration: .5,
      ease: [.22, 1, .36, 1]
    },
    className: "relative flex min-h-[250px] flex-col overflow-hidden rounded-3xl p-[22px] pb-[84px] text-white",
    style: {
      background: "linear-gradient(140deg, " + c + `, ` + u + `)`
    },
    children: [
      e ? (0, A.jsx)("div", {
        className: "absolute inset-0 scale-125 opacity-45 blur-2xl",
        children: (0, A.jsx)(i, {
          src: e,
          alt: ``,
          fill: true,
          sizes: "400px",
          className: `object-cover`
        })
      }) : null,
      (0, A.jsx)(`span`, {
        className: `kernl-aurora absolute -left-[25%] -top-[30%] h-[80%] w-[80%] rounded-full opacity-60 blur-3xl`,
        style: { backgroundColor: c }
      }),
      (0, A.jsx)(`span`, {
        className: `kernl-aurora absolute -right-[30%] top-[20%] h-[70%] w-[75%] rounded-full opacity-50 blur-3xl [animation-delay:-7s]`,
        style: { backgroundColor: f }
      }),
      (0, A.jsx)("div", {
        className: `absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-black/45`
      }),
      (0, A.jsx)(I, {}),
      (0, A.jsxs)(`div`, {
        className: "relative flex flex-col gap-[4px]",
        children: [
          (0, A.jsx)("span", {
            className: `text-[12px] font-[700] uppercase tracking-[0.14em] text-white/75`,
            children: t
          }),
          (0, A.jsx)("span", {
            className: "text-[60px] font-[900] leading-none tabular-nums tracking-[-0.03em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.25)]",
            children: (0, A.jsx)(P, { value: n })
          }),
          (0, A.jsx)(`span`, {
            className: "text-[15px] font-[600] text-white/85",
            children: o(`ui.minutes_listened`)
          }),
          r && (0, A.jsxs)(l.div, {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: {
              delay: .45,
              duration: .4,
              ease: [.22, 1, .36, 1]
            },
            className: "mt-[14px] inline-flex items-center gap-[10px] self-start rounded-2xl border border-white/15 bg-black/25 px-[12px] py-[9px] backdrop-blur-md",
            children: [
              (0, A.jsx)(R, { title: r.title }),
              (0, A.jsxs)(`span`, {
                className: `flex min-w-0 flex-col`,
                children: [
                  (0, A.jsx)("span", {
                    className: "text-[16px] font-[800] leading-tight",
                    children: r.title
                  }),
                  (0, A.jsx)("span", {
                    className: `text-[12.5px] leading-snug text-white/80`,
                    children: r.detail
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  })
}
function R({ title: e }) {
  let n = (0, v.useId)(),
    r = /night/i.test(e),
    i = /early|morning/i.test(e),
    a = /evening/i["test"](e),
    [o, s] = r ? ["#a5b4fc", "#6366f1"] : i ? [`#fde68a`, `#fb923c`] : a ? [
      "#fda4af",
      `#f97316`
    ] : [`#fde047`, "#f59e0b"];
  return (0, A.jsxs)(`svg`, {
    width: `34`,
    height: `34`,
    viewBox: `0 0 34 34`,
    className: "shrink-0",
    "aria-hidden": `true`,
    children: [
      (0, A.jsx)("defs", {
        children: (0, A.jsxs)("linearGradient", {
          id: n + `-g`,
          x1: `0`,
          y1: `0`,
          x2: `1`,
          y2: `1`,
          children: [
            (0, A.jsx)("stop", {
              offset: `0`,
              stopColor: o
            }),
            (0, A.jsx)("stop", {
              offset: `1`,
              stopColor: s
            })
          ]
        })
      }),
      (0, A.jsx)("rect", {
        width: `34`,
        height: `34`,
        rx: `10`,
        fill: `rgba(255,255,255,0.12)`
      }),
      r ? (0, A.jsx)("path", {
        d: `M21.5 22.5a8 8 0 0 1-9.9-11.4 8.6 8.6 0 1 0 11.2 10.8 7.8 7.8 0 0 1-1.3.6Z`,
        fill: `url(#` + n + "-g)",
        className: "kernl-fact-pop"
      }) : (0, A.jsxs)(`g`, {
        className: "kernl-fact-spin",
        style: { transformOrigin: `17px 17px` },
        children: [
          (0, A.jsx)("circle", {
            cx: `17`,
            cy: `17`,
            r: `5.5`,
            fill: `url(#` + n + `-g)`
          }),
          Array.from({ length: 8 }, (e, n) => (0, A.jsx)("rect", {
            x: "16.2",
            y: `5`,
            width: "1.6",
            height: "3.6",
            rx: `0.8`,
            fill: o,
            transform: "rotate(" + n * 45 + ` 17 17)`
          }, n))
        ]
      })
    ]
  })
}
function z({
  value: e,
  label: t,
  from: n,
  to: r,
  icon: i,
  index: a,
  format: o
}) {
  return (0, A.jsxs)(l.div, {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      delay: .15 + a * .08,
      duration: .4,
      ease: [.22, 1, .36, 1]
    },
    className: "relative flex min-w-0 flex-col gap-[2px] overflow-hidden rounded-2xl px-[14px] py-[12px]",
    style: {
      background: `linear-gradient(135deg, ` + n + `, ` + r + `)`
    },
    children: [
      (0, A.jsx)(`span`, {
        className: "absolute right-[10px] top-[10px] text-white/85",
        children: i
      }),
      (0, A.jsx)(`span`, {
        className: `mt-[18px] truncate text-[26px] font-[800] leading-tight tabular-nums text-white`,
        children: (0, A.jsx)(P, {
          value: e,
          format: o,
          duration: 900 + a * 120
        })
      }),
      (0, A.jsx)(`span`, {
        className: "text-[12px] font-[500] text-white/75",
        children: t
      })
    ]
  })
}
var B = {
  plays: (0, A.jsxs)(`svg`, {
    width: `20`,
    height: `20`,
    viewBox: "0 0 24 24",
    fill: `none`,
    stroke: "currentColor",
    strokeWidth: `2`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: [
      (0, A.jsx)("circle", {
        cx: `12`,
        cy: `12`,
        r: `9`
      }),
      (0, A.jsx)(`path`, {
        d: `M10 8.5v7l5.5-3.5z`,
        fill: `currentColor`
      })
    ]
  }),
  songs: (0, A.jsxs)(`svg`, {
    width: `20`,
    height: `20`,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: `2`,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": `true`,
    children: [
      (0, A.jsx)("path", { d: "M9 18V5l11-2v13" }),
      (0, A.jsx)(`circle`, {
        cx: `6`,
        cy: `18`,
        r: `3`
      }),
      (0, A.jsx)("circle", {
        cx: `17`,
        cy: `16`,
        r: `3`
      })
    ]
  }),
  artists: (0, A.jsxs)("svg", {
    width: `20`,
    height: `20`,
    viewBox: `0 0 24 24`,
    fill: "none",
    stroke: `currentColor`,
    strokeWidth: `2`,
    strokeLinecap: "round",
    strokeLinejoin: `round`,
    "aria-hidden": "true",
    children: [
      (0, A.jsx)("rect", {
        x: `9`,
        y: `2`,
        width: `6`,
        height: `11`,
        rx: `3`
      }),
      (0, A.jsx)("path", {
        d: `M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8`
      })
    ]
  }),
  streak: (0, A.jsx)(`svg`, {
    width: `20`,
    height: `20`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: "currentColor",
    strokeWidth: `2`,
    strokeLinecap: "round",
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: (0, A.jsx)(`path`, {
      d: `M12 22c4 0 7-2.8 7-7 0-4.5-4-7-5-11-2 2-3 4-3 6-1-1-2-2-2-4-2.5 2.5-4 5.5-4 9 0 4.2 3 7 7 7Z`
    })
  })
};
function V({ kind: e }) {
  let n = (0, v.useId)(),
    [r, i] = {
      first: ["#34d399", `#0ea5e9`],
      repeat: ["#f472b6", "#a855f7"],
      skip: ["#fbbf24", "#f97316"],
      time: ["#60a5fa", `#6366f1`]
    }[e],
    a = "url(#" + n + "-s)";
  return (0, A.jsx)(`span`, {
    className: "relative flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-[14px]",
    style: {
      background: "linear-gradient(135deg, " + r + "26, " + i + "40)"
    },
    children: (0, A.jsxs)("svg", {
      width: `26`,
      height: `26`,
      viewBox: `0 0 26 26`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, A.jsx)("defs", {
          children: (0, A.jsxs)("linearGradient", {
            id: n + `-s`,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `1`,
            children: [
              (0, A.jsx)("stop", {
                offset: `0`,
                stopColor: r
              }),
              (0, A.jsx)(`stop`, {
                offset: `1`,
                stopColor: i
              })
            ]
          })
        }),
        e === "first" && (0, A.jsxs)(`g`, {
          className: "kernl-fact-pop",
          style: { transformOrigin: `6px 22px` },
          children: [
            (0, A.jsx)("path", {
              d: "M6 23V3",
              stroke: a,
              strokeWidth: `2.4`,
              strokeLinecap: "round"
            }),
            (0, A.jsx)(`path`, {
              d: "M6 4h12.5l-3 4.5 3 4.5H6z",
              fill: a,
              opacity: `0.9`
            })
          ]
        }),
        e === `repeat` && (0, A.jsxs)(`g`, {
          className: "kernl-fact-spin",
          style: { transformOrigin: "13px 13px" },
          children: [
            (0, A.jsx)(`path`, {
              d: "M20.5 9.5A8 8 0 0 0 6 8",
              stroke: a,
              strokeWidth: "2.4",
              strokeLinecap: `round`
            }),
            (0, A.jsx)("path", {
              d: "M5.5 16.5A8 8 0 0 0 20 18",
              stroke: a,
              strokeWidth: "2.4",
              strokeLinecap: "round"
            }),
            (0, A.jsx)("path", {
              d: "M21.5 5v5h-5M4.5 21v-5h5",
              stroke: a,
              strokeWidth: `2.4`,
              strokeLinecap: `round`,
              strokeLinejoin: "round"
            })
          ]
        }),
        e === `skip` && (0, A.jsxs)(`g`, {
          className: "kernl-fact-nudge",
          children: [
            (0, A.jsx)("path", {
              d: "M5 6l7 7-7 7",
              stroke: a,
              strokeWidth: "2.6",
              strokeLinecap: `round`,
              strokeLinejoin: `round`
            }),
            (0, A.jsx)("path", {
              d: `M12.5 6l7 7-7 7`,
              stroke: a,
              strokeWidth: `2.6`,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              opacity: `0.6`
            })
          ]
        }),
        e === "time" && (0, A.jsxs)(`g`, {
          children: [
            (0, A.jsx)("circle", {
              cx: `13`,
              cy: "14.5",
              r: `8.5`,
              stroke: a,
              strokeWidth: `2.4`
            }),
            (0, A.jsx)("path", {
              d: `M10.5 3h5`,
              stroke: a,
              strokeWidth: `2.4`,
              strokeLinecap: `round`
            }),
            (0, A.jsx)("path", {
              d: `M13 14.5V9.5`,
              stroke: a,
              strokeWidth: "2.4",
              strokeLinecap: `round`,
              className: "kernl-fact-sweep",
              style: { transformOrigin: "13px 14.5px" }
            })
          ]
        })
      ]
    })
  })
}
var U = 3e5, W = null;
function G() {
  let t = W && Date.now() - W.at < U ? W : null,
    [n, r] = (0, v.useState)(t?.items ?? null),
    [i, a] = (0, v.useState)(t?.items.length ?? 0),
    [s, c] = (0, v.useState)(null);
  return (0, v.useEffect)(() => {
    if (W && Date.now() - W.at < U) return;
    let n = false;
    return (async () => {
      let i = [], s;
      try {
        for (let t = 0; t < 40; t += 1) {
          let t = await o.getHistory(s, 200);
          if (n) return;
          if (i.push(...t.items), a(i.length), !t.nextCursor || t.items.length === 0) break;
          s = t.nextCursor
        }
        W = { at: Date.now(), items: i }, r(i)
      } catch (t) {
        if (n) return;
        i.length > 0 ? r(i) : c(t instanceof Error ? t.message : String(t))
      }
    })(), () => {
      n = true
    }
  }, []), { items: n, loaded: i, error: s }
}
var Y = [
    { id: "month", label: "ui.period_4_weeks" },
    { id: "half", label: "ui.period_6_months" },
    { id: "year", label: "ui.period_year" },
    { id: "all", label: "ui.all_time" }
  ],
  X = { fontFamily: "var(--font-inter), sans-serif" };
function Q(e) {
  return `` + (e % 12 == 0 ? 12 : e % 12) + (e < 12 ? `am` : `pm`)
}
function ee({ byHour: e }) { let t = Z; 
  let { t: n } = d(),
    [r, i] = (0, v.useState)(null),
    a = Math.max(1, ...e),
    o = e.indexOf(Math.max(...e)),
    s = r ?? o;
  return (0, A.jsxs)("div", {
    className: "flex flex-col gap-[8px]",
    children: [
      (0, A.jsxs)("div", {
        className: "flex items-baseline justify-between text-[12px]",
        children: [
          (0, A.jsx)("span", {
            className: "text-text-secondary",
            children: n("ui.when_you_listen")
          }),
          (0, A.jsxs)("span", {
            className: "text-text-primary tabular-nums",
            children: [
              Q(s),
              `: `,
              Math.round(e[s]),
              " min",
              r === null ? " (peak)" : ``
            ]
          })
        ]
      }),
      (0, A.jsx)("div", {
        className: "flex h-[96px] items-end gap-[2px]",
        onPointerLeave: () => i(null),
        role: "img",
        "aria-label": n("ui.minutes_listened_by_hour_of_day"),
        children: e.map((e, n) => (0, A.jsx)("button", {
          type: "button",
          "aria-label": Q(n) + `: ` + Math.round(e) + " minutes",
          onPointerEnter: () => i(n),
          onClick: () => i(n),
          className: "flex h-full flex-1 items-end border-none bg-transparent p-0 cursor-pointer",
          children: (0, A.jsx)("span", {
            className: "block w-full rounded-t-[4px] transition-colors " + t(n === s ? 296 : 391),
            style: {
              height: Math.max(e > 0 ? 3 : 1, e / a * 100) + `%`
            }
          })
        }, n))
      }),
      (0, A.jsxs)("div", {
        className: "flex justify-between text-[10.5px] text-text-tertiary tabular-nums",
        children: [
          (0, A.jsx)("span", { children: "12am" }),
          (0, A.jsx)("span", { children: "6am" }),
          (0, A.jsx)("span", { children: "12pm" }),
          (0, A.jsx)("span", { children: "6pm" }),
          (0, A.jsx)("span", { children: "11pm" })
        ]
      })
    ]
  })
}
function te({ buckets: e, unit: t }) { let n = Z; 
  let { t: r } = d(), [i, a] = (0, v.useState)(null);
  if (e.length === 0) return null;
  let o = Math.max(1, ...e.map(e => e.minutes)),
    s = e.reduce((e, t) => e + t.minutes, 0),
    c = i === null ? null : e[i];
  return (0, A.jsxs)("div", {
    className: "flex flex-col gap-[10px]",
    children: [
      (0, A.jsxs)("div", {
        className: "flex items-baseline justify-between gap-[12px]",
        children: [
          (0, A.jsx)("span", {
            className: "text-[17px] font-[800] text-text-primary",
            children: r("ui.listening_time")
          }),
          (0, A.jsx)("span", {
            className: "truncate text-[12.5px] tabular-nums text-text-secondary",
            children: c ? c.label + `: ` + Math.round(c.minutes) + " min" : Math.round(s / Math.max(1, e.length)) + " min a " + t + " on average"
          })
        ]
      }),
      (0, A.jsx)("div", {
        className: "flex h-[120px] items-end gap-[2px]",
        onPointerLeave: () => a(null),
        role: "img",
        "aria-label": r("ui.minutes_listened_over_time"),
        children: e.map((e, t) => (0, A.jsx)("button", {
          type: "button",
          "aria-label": e.label + `: ` + Math.round(e.minutes) + " minutes",
          onPointerEnter: () => a(t),
          onClick: () => a(t),
          className: "flex h-full min-w-0 flex-1 items-end border-none bg-transparent p-0",
          children: (0, A.jsx)("span", {
            className: "block w-full rounded-t-[3px] transition-colors " + n(i === t ? 381 : 340),
            style: {
              height: Math.max(e.minutes > 0 ? 3 : 1, e.minutes / o * 100) + `%`
            }
          })
        }, t))
      }),
      (0, A.jsxs)("div", {
        className: "flex justify-between text-[10.5px] text-text-tertiary tabular-nums",
        children: [
          (0, A.jsx)("span", { children: e[0].label }),
          (0, A.jsx)("span", {
            children: e[e.length - 1].label
          })
        ]
      })
    ]
  })
}
function ne({ embedded: e = false }) { let t = Z; 
  let { t: a } = d(),
    o = s(),
    { items: l, loaded: u, error: m } = G(),
    [h, g] = (0, v.useState)("month"),
    y = (0, v.useMemo)(() => l ? T(C(l, h)) : null, [l, h]),
    b = (0, v.useMemo)(() => l ? k(C(l, h), h) : [], [l, h]),
    x = h === "month" ? "day" : h === "all" ? "month" : "week",
    S = y && y.minutes > 0 ? D(y) : null,
    w = y?.topSongs[0],
    E = y?.topArtists[0],
    O = () => {
      if (!y?.topSongs.length) return;
      let n = y.topSongs.map(t => c(t.track));
      f.playTrack(n[0], n, null)
    },
    j = w?.track.cover?.url,
    M = Y.map(e => ({...e, label: a(e.label) })),
    N = M.find(e => e.id === h)?.label;
  return (0, A.jsx)("div", {
    className: t(e ? 444 : 401),
    style: X,
    children: (0, A.jsxs)("div", {
      className: t(e ? 371 : 406) + " pb-[40px] flex flex-col gap-[22px] max-w-[760px]",
      children: [
        !e && (0, A.jsxs)("div", {
          className: "flex flex-col gap-[4px]",
          children: [
            (0, A.jsx)(`h1`, {
              className: "kd-page-title m-0 text-[32px] font-[800] tracking-tight text-text-primary",
              children: a("ui.your_stats")
            }),
            (0, A.jsx)(`p`, {
              className: "m-0 text-[13px] text-text-tertiary",
              children: a("ui.your_listening_wrapped_up")
            })
          ]
        }),
        (0, A.jsx)(F, {
          value: h,
          options: M,
          onChange: g
        }),
        m && (0, A.jsx)(_, {
          icon: (0, A.jsx)(n, { size: 28 }),
          title: a("ui.couldnt_load_your_history"),
          children: m
        }),
        !l && !m && (0, A.jsxs)("div", {
          className: "flex flex-col items-center gap-[10px] py-[60px] text-text-secondary",
          children: [
            (0, A.jsx)("div", {
              className: "h-[28px] w-[28px] animate-spin rounded-full border-[3px] border-white/20 border-t-fuchsia-400"
            }),
            (0, A.jsxs)(`p`, {
              className: "m-0 text-[14px]",
              children: [
                a("ui.reading_your_history"),
                ` `,
                u > 0 ? u + " plays so far" : ``
              ]
            })
          ]
        }),
        y && y.plays === 0 && (0, A.jsx)(`p`, {
          className: "m-0 text-[14px] text-text-secondary",
          children: a("ui.nothing_played_in_this_period_yet")
        }),
        y && y.plays > 0 && (0, A.jsxs)(A.Fragment, {
          children: [
            (0, A.jsx)(L, {
              cover: j,
              periodLabel: N,
              minutes: y.minutes,
              type: S
            }),
            (0, A.jsxs)("div", {
              className: "grid grid-cols-2 sm:grid-cols-4 gap-[10px]",
              children: [
                (0, A.jsx)(z, {
                  index: 0,
                  value: y.plays,
                  label: "plays",
                  from: "#f43f5e",
                  to: "#f97316",
                  icon: B.plays
                }),
                (0, A.jsx)(z, {
                  index: 1,
                  value: y.uniqueSongs,
                  label: a("ui.different_songs"),
                  from: "#0ea5e9",
                  to: "#4f46e5",
                  icon: B.songs
                }),
                (0, A.jsx)(z, {
                  index: 2,
                  value: y.uniqueArtists,
                  label: "artists",
                  from: "#10b981",
                  to: "#0f766e",
                  icon: B.artists
                }),
                (0, A.jsx)(z, {
                  index: 3,
                  value: y.longestStreakDays,
                  format: e => e + " day" + (e === 1 ? `` : `s`),
                  label: a("ui.longest_streak"),
                  from: "#fbbf24",
                  to: "#db2777",
                  icon: B.streak
                })
              ]
            }),
            E && (0, A.jsxs)("section", {
              className: "flex flex-col gap-[12px]",
              children: [
                (0, A.jsx)(`h2`, {
                  className: "m-0 text-[20px] font-[800] text-text-primary",
                  children: a("ui.top_artists")
                }),
                (0, A.jsxs)("button", {
                  type: "button",
                  onClick: () => E.id && o("/artist?id=" + encodeURIComponent(E.id)),
                  className: "flex items-center gap-[16px] rounded-3xl bg-bg-panel p-[16px] border-none text-left cursor-pointer",
                  children: [
                    (0, A.jsx)("div", {
                      className: "relative h-[96px] w-[96px] shrink-0 overflow-hidden rounded-full bg-border-alpha-14 ring-[3px] ring-fuchsia-500/70",
                      children: E.coverUrl && (0, A.jsx)(i, {
                        src: E.coverUrl,
                        alt: ``,
                        fill: true,
                        sizes: "96px",
                        className: "object-cover"
                      })
                    }),
                    (0, A.jsxs)("div", {
                      className: "flex min-w-0 flex-col gap-[2px]",
                      children: [
                        (0, A.jsx)("span", {
                          className: "text-[12px] font-[700] uppercase tracking-[0.08em] text-fuchsia-400",
                          children: "#1 artist"
                        }),
                        (0, A.jsx)("span", {
                          className: "truncate text-[22px] font-[800] text-text-primary",
                          children: E.name
                        }),
                        (0, A.jsxs)("span", {
                          className: "text-[13px] text-text-secondary",
                          children: [
                            Math.round(E.minutes).toLocaleString(),
                            " minutes"
                          ]
                        })
                      ]
                    })
                  ]
                }),
                (0, A.jsx)("div", {
                  className: "flex gap-[14px] overflow-x-auto pb-[4px]",
                  children: y.topArtists.slice(1, 10).map((e, n) => (0, A.jsxs)("button", {
                    type: "button",
                    onClick: () => e.id && o("/artist?id=" + encodeURIComponent(e.id)),
                    className: "flex w-[84px] shrink-0 flex-col items-center gap-[6px] border-none bg-transparent p-0 cursor-pointer",
                    children: [
                      (0, A.jsxs)("div", {
                        className: "relative h-[76px] w-[76px] overflow-hidden rounded-full bg-border-alpha-14",
                        children: [
                          e.coverUrl && (0, A.jsx)(i, {
                            src: e.coverUrl,
                            alt: ``,
                            fill: true,
                            sizes: "76px",
                            className: "object-cover"
                          }),
                          (0, A.jsx)("span", {
                            className: "absolute bottom-[2px] left-[2px] flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-black/70 px-[5px] text-[11px] font-[800] text-white",
                            children: n + 2
                          })
                        ]
                      }),
                      (0, A.jsx)("span", {
                        className: "w-full truncate text-center text-[12px] font-[600] text-text-primary",
                        children: e.name
                      })
                    ]
                  }, e.id + `-` + e.name))
                })
              ]
            }),
            w && (0, A.jsxs)("button", {
              type: "button",
              onClick: O,
              className: "relative flex min-h-[170px] flex-col justify-end overflow-hidden rounded-3xl border-none p-[18px] text-left text-white transition-transform duration-150 active:scale-[0.98]",
              children: [
                j ? (0, A.jsx)("div", {
                  className: "absolute inset-0",
                  children: (0, A.jsx)(i, {
                    src: j,
                    alt: ``,
                    fill: true,
                    sizes: "600px",
                    className: "object-cover"
                  })
                }) : null,
                (0, A.jsx)("div", {
                  className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10"
                }),
                (0, A.jsxs)("div", {
                  className: "relative flex flex-col gap-[3px]",
                  children: [
                    (0, A.jsx)("span", {
                      className: "text-[12px] font-[700] uppercase tracking-[0.1em] text-amber-300",
                      children: a("ui.your_1_song")
                    }),
                    (0, A.jsx)("span", {
                      className: "truncate text-[26px] font-[900] leading-tight tracking-tight",
                      children: w.track.title
                    }),
                    (0, A.jsxs)("span", {
                      className: "truncate text-[14px] text-white/80",
                      children: [
                        (w.track.artists ?? []).map(e => e.name).join(`, `),
                        " · ",
                        w.plays,
                        " plays"
                      ]
                    })
                  ]
                })
              ]
            }),
            (0, A.jsxs)("section", {
              className: "flex flex-col gap-[10px]",
              children: [
                (0, A.jsxs)("div", {
                  className: "flex items-center justify-between",
                  children: [
                    (0, A.jsx)(`h2`, {
                      className: "m-0 text-[20px] font-[800] text-text-primary",
                      children: a("ui.top_songs")
                    }),
                    (0, A.jsxs)(r, {
                      onClick: O,
                      className: "!h-[34px] px-[16px] flex items-center gap-[6px] !text-[13px] !rounded-full",
                      children: [
                        (0, A.jsx)(p, { size: 14 }),
                        ` `,
                        a("ui.play_all")
                      ]
                    })
                  ]
                }),
                (0, A.jsx)(`ol`, {
                  className: "m-0 p-0 list-none flex flex-col gap-[2px]",
                  children: y.topSongs.map((e, n) => (0, A.jsx)(`li`, {
                    children: (0, A.jsxs)("button", {
                      type: "button",
                      onClick: () => {
                        let r = y.topSongs.map(t => c(t.track));
                        f.playTrack(r[n], r, null)
                      },
                      className: "flex w-full items-center gap-[12px] rounded-2xl border-none text-left cursor-pointer hover:bg-border-alpha-14 " + t(n === 0 ? 457 : 323),
                      children: [
                        (0, A.jsx)("span", {
                          className: "w-[24px] shrink-0 text-center font-[800] tabular-nums " + t(n < 3 ? 407 : 409),
                          children: n + 1
                        }),
                        (0, A.jsx)("div", {
                          className: "relative shrink-0 overflow-hidden rounded-lg bg-border-alpha-14 " + t(n === 0 ? 422 : 281),
                          children: e.track.cover?.url && (0, A.jsx)(i, {
                            src: e.track.cover.url,
                            alt: ``,
                            fill: true,
                            sizes: "64px",
                            className: "object-cover"
                          })
                        }),
                        (0, A.jsxs)("div", {
                          className: "flex min-w-0 flex-1 flex-col",
                          children: [
                            (0, A.jsx)("span", {
                              className: "truncate font-[600] text-text-primary " + t(n === 0 ? 395 : 278),
                              children: e.track.title
                            }),
                            (0, A.jsx)("span", {
                              className: "truncate text-[12px] text-text-secondary",
                              children: (e.track.artists ?? []).map(e => e.name).join(`, `)
                            })
                          ]
                        }),
                        (0, A.jsxs)("span", {
                          className: "shrink-0 rounded-full bg-border-alpha-14 px-[8px] py-[3px] text-[11px] font-[600] text-text-secondary tabular-nums",
                          children: [e.plays, `×`]
                        })
                      ]
                    })
                  }, e.track.id))
                })
              ]
            }),
            (0, A.jsx)("section", {
              className: "rounded-3xl bg-bg-panel p-[18px]",
              children: (0, A.jsx)(te, {
                buckets: b,
                unit: x
              })
            }),
            (0, A.jsx)("section", {
              className: "rounded-3xl bg-bg-panel p-[18px]",
              children: (0, A.jsx)(ee, {
                byHour: y.byHour
              })
            }),
            (0, A.jsxs)("section", {
              className: "flex flex-col gap-[10px]",
              children: [
                (0, A.jsx)(`h2`, {
                  className: "m-0 text-[20px] font-[800] text-text-primary",
                  children: a("ui.fun_facts")
                }),
                (0, A.jsxs)("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-[10px]",
                  children: [
                    y.firstSong && (0, A.jsx)($, {
                      icon: "first",
                      label: a("ui.first_song_of_the_period"),
                      value: y.firstSong.title
                    }),
                    y.mostReplayed && (0, A.jsx)($, {
                      icon: "repeat",
                      label: a("ui.put_on_repeat_the_most"),
                      value: y.mostReplayed.track.title + " · " + y.mostReplayed.loops + " extra loops"
                    }),
                    y.mostSkipped && (0, A.jsx)($, {
                      icon: "skip",
                      label: a("ui.skipped_the_most"),
                      value: y.mostSkipped.track.title + " · " + y.mostSkipped.skips + " times"
                    }),
                    (0, A.jsx)($, {
                      icon: "time",
                      label: a("ui.on_average"),
                      value: Math.round(y.minutes / Math.max(1, y.daysCovered)) + " min a day · " + Math.round(y.minutes / 60) + " hours total"
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    })
  })
}
function $({ icon: e, label: t, value: n }) {
  return (0, A.jsxs)("div", {
    className: "flex items-center gap-[12px] rounded-2xl bg-bg-panel p-[12px] min-w-0",
    children: [
      (0, A.jsx)(V, { kind: e }),
      (0, A.jsxs)("div", {
        className: "flex min-w-0 flex-col",
        children: [
          (0, A.jsx)("span", {
            className: "text-[12px] text-text-tertiary",
            children: t
          }),
          (0, A.jsx)("span", {
            className: "truncate text-[14px] font-[600] text-text-primary",
            children: n
          })
        ]
      })
    ]
  })
}
export { ne as default };


// ---- restored string decoders (copied from original bundle) ----
function Z(e,t){let n=J();return Z=function(e,t){return e-=276,n[e]},Z(e,t)}
function J(){let e=[`indexOf`,`ui.on_average`,`text-[14px]`,`ui.put_on_repeat_the_most`,`relative h-[96px] w-[96px] shrink-0 overflow-hidden rounded-full bg-border-alpha-14 ring-[3px] ring-fuchsia-500/70`,`h-[44px] w-[44px]`,`#0f766e`,`grid grid-cols-1 sm:grid-cols-2 gap-[10px]`,` pb-[40px] flex flex-col gap-[22px] max-w-[760px]`,`ui.minutes_listened_by_hour_of_day`,`ui.all_time`,`flex flex-col items-center gap-[10px] py-[60px] text-text-secondary`,`flex items-baseline justify-between gap-[12px]`,`div`,`flex h-[120px] items-end gap-[2px]`,`truncate text-[26px] font-[900] leading-tight tracking-tight`,`ui.couldnt_load_your_history`,`playTrack`,`absolute bottom-[2px] left-[2px] flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-black/70 px-[5px] text-[11px] font-[800] text-white`,` on average`,`bg-gradient-to-t from-fuchsia-500 to-amber-300`,`truncate text-[14px] font-[600] text-text-primary`,` plays so far`,`ui.when_you_listen`,`ui.period_6_months`,`relative h-[76px] w-[76px] overflow-hidden rounded-full bg-border-alpha-14`,`#10b981`,`m-0 text-[13px] text-text-tertiary`,`text-[12px] font-[700] uppercase tracking-[0.1em] text-amber-300`,`#fbbf24`,`ui.minutes_listened_over_time`,`coverUrl`,`var(--font-inter), sans-serif`,`truncate text-[14px] text-white/80`,`ui.period_year`,`text-[12px] font-[700] uppercase tracking-[0.08em] text-fuchsia-400`,`toLocaleString`,`96px`,`longestStreakDays`,`round`,`span`,`year`,`repeat`,`6am`,`m-0 text-[14px]`,`byHour`,`streak`,`bg-transparent px-[8px] py-[8px]`,`rounded-3xl bg-bg-panel p-[18px]`,`join`,`label`,`skips`,`ui.fun_facts`,`text-[17px] font-[800] text-text-primary`,` min a day · `,`plays`,` · `,`ui.nothing_played_in_this_period_yet`,`ui.skipped_the_most`,`all`,`w-full truncate text-center text-[12px] font-[600] text-text-primary`,` min`,`block w-full rounded-t-[3px] transition-colors `,`flex min-w-0 flex-1 flex-col`,`bg-gradient-to-t from-sky-500/70 to-sky-300/70`,`flex h-[96px] items-end gap-[2px]`,` plays`,`time`,`name`,`ui.your_listening_wrapped_up`,`flex min-w-0 flex-col`,`relative shrink-0 overflow-hidden rounded-lg bg-border-alpha-14 `,`firstSong`,`object-cover`,`w-[24px] shrink-0 text-center font-[800] tabular-nums `,`6pm`,`skip`,`64px`,`#0ea5e9`,` times`,` extra loops`,`songs`,`flex flex-col gap-[10px]`,`m-0 text-[20px] font-[800] text-text-primary`,`ui.top_songs`,`text-text-primary tabular-nums`,`map`,`text-[12px] text-text-tertiary`,`topArtists`,`flex items-center justify-between`,`uniqueArtists`,`relative flex min-h-[170px] flex-col justify-end overflow-hidden rounded-3xl border-none p-[18px] text-left text-white transition-transform duration-150 active:scale-[0.98]`,`11pm`,`daysCovered`,`mostSkipped`,`pt-[4px]`,`/artist?id=`,`flex h-full flex-1 items-end border-none bg-transparent p-0 cursor-pointer`,`ui.your_stats`,`ui.your_1_song`,`length`,`#f97316`,`flex flex-col gap-[12px]`,`img`,`truncate text-[22px] font-[800] text-text-primary`,`bg-gradient-to-t from-sky-500 to-emerald-300`,`flex items-baseline justify-between text-[12px]`,`flex items-center gap-[12px] rounded-2xl bg-bg-panel p-[12px] min-w-0`,`ui.longest_streak`,`ui.top_artists`,`text-text-secondary`,`mostReplayed`,`76px`,`topSongs`,`ui.reading_your_history`,`bg-white/20`,`flex items-center gap-[16px] rounded-3xl bg-bg-panel p-[16px] border-none text-left cursor-pointer`,`relative flex flex-col gap-[3px]`,`flex w-[84px] shrink-0 flex-col items-center gap-[6px] border-none bg-transparent p-0 cursor-pointer`,`text-[16px]`,` min a `,`#f43f5e`,`uniqueSongs`,`loops`,`flex w-full items-center gap-[12px] rounded-2xl border-none text-left cursor-pointer hover:bg-border-alpha-14 `,`h-full w-full overflow-y-auto overflow-x-hidden`,`find`,`reduce`,`week`,`#db2777`,`px-8 pt-[24px]`,`text-[18px] text-fuchsia-400`,`title`,`text-[14px] text-text-tertiary`,`text-[13px] text-text-secondary`,`12pm`,`grid grid-cols-2 sm:grid-cols-4 gap-[10px]`,`max`,`track`,`cover`,`half`,`600px`,`m-0 text-[14px] text-text-secondary`,`artists`,`minutes`,` day`,`h-[64px] w-[64px]`,`m-0 p-0 list-none flex flex-col gap-[2px]`,`slice`,`section`,`flex justify-between text-[10.5px] text-text-tertiary tabular-nums`,`truncate font-[600] text-text-primary `,`flex gap-[14px] overflow-x-auto pb-[4px]`,`#4f46e5`,` (peak)`,`ui.play_all`,`truncate text-[12.5px] tabular-nums text-text-secondary`,`ui.listening_time`,` hours total`,`flex h-full min-w-0 flex-1 items-end border-none bg-transparent p-0`,`#1 artist`,` minutes`,`ui.different_songs`,`!h-[34px] px-[16px] flex items-center gap-[6px] !text-[13px] !rounded-full`,`h-[28px] w-[28px] animate-spin rounded-full border-[3px] border-white/20 border-t-fuchsia-400`,`block w-full rounded-t-[4px] transition-colors `,`month`,`flex min-w-0 flex-col gap-[2px]`,`w-full`,`ui.period_4_weeks`,`truncate text-[12px] text-text-secondary`,`flex flex-col gap-[8px]`,`button`,`shrink-0 rounded-full bg-border-alpha-14 px-[8px] py-[3px] text-[11px] font-[600] text-text-secondary tabular-nums`,`day`,`absolute inset-0`,`flex flex-col gap-[4px]`,`ui.first_song_of_the_period`,`first`,`kd-page-title m-0 text-[32px] font-[800] tracking-tight text-text-primary`,`12am`,`bg-gradient-to-r from-fuchsia-600/25 to-transparent p-[12px]`,`absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10`,`url`];return J=function(){return e},J()}
function O(e,t){let n=S();return O=function(e,t){return e-=418,n[e]},O(e,t)}
function S(){let e=`round(Friday(Morning starter(minutes(Unknown Artist(Monday(name:(size(sort(floor(length(cover(month(XPFfj(numeric(getDay(plays(All-day listener(Evening unwinder(Saturday(toLocaleDateString(half(s are your biggest day.(ceil(name(track(filter(Wednesday(Sunday(add(getHours(max(Thursday(map(now(playedDurationMs(slice(isFinite(Early bird(unknown(set(getMonth(You listen most around (indexOf(loops(fill(getTime(getDate(short(getFullYear(artists(url(Tuesday(values(order(skipped(from(loopCount(Night owl(AnhaK(get(year(2-digit(setHours(, and (byWeekday(byHour(listenedAt(skips(parse(Afternoon grinder(has`.split(`(`);return S=function(){return e},S()}
