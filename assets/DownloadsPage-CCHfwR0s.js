import { a as e } from "./rolldown-runtime-B0Z9INg1.js";
import { o as t } from "./storage-4d__Tfj_.js";
import {
  Gn as n,
  Ht as r,
  It as i,
  Kn as a,
  On as o,
  Pt as s,
  Ut as c,
  Wt as l,
  Xt as u,
  Zt as d,
  at as f,
  c as p,
  en as m,
  jt as h,
  l as g,
  qt as _,
  rn as v,
  u as y,
  wn as b
} from "./api-DjjkVni7.js";
import { Rt as x, _ as S, a as C, c as w, m as T, p as E } from "./localSongs-D4PWm8Ls.js";
import { n as D } from "./playerStore-BIAxWcUv.js";
import { a as ee, g as te, i as O, l as k, m as A, p as j, s as M } from "./index-BVCYeV0Z.js";
var N = e(t(), 1), P = x();
function ne({ songs: e, onDone: t }) {
  let { t: i } = E(),
    [o, s] = (0, N.useState)([]),
    [c, l] = (0, N.useState)(false);
  (0, N.useEffect)(() => {
    s(e.map(e => ({
      title: e.title,
      artists: e.artists
    })))
  }, [e]);
  let u = (e, t, n) => s(i => i.map((r, i) => i === e ? {
      ...r,
      [t]: n
    } : r)),
    d = async () => {
      l(true);
      try {
        await Promise.all(e.map((e, t) => C(e.id, o[t]?.title ?? e.title, o[t]?.artists ?? e.artists)))
      } finally {
        l(false), t(true)
      }
    };
  return (0, P.jsx)(b, {
    open: e.length > 0,
    onOpenChange: e => !e && t(false),
    maxWidth: 420,
    maxHeight: "80vh",
    children: (0, P.jsxs)("form", {
      className: "flex flex-col gap-[14px] px-[20px] pb-[20px]",
      onSubmit: e => {
        e.preventDefault(), d()
      },
      children: [
        (0, P.jsxs)("div", {
          className: "flex flex-col gap-[4px]",
          children: [
            (0, P.jsx)(`h3`, {
              className: "m-0 text-[16px] font-[600] text-text-primary",
              children: e.length === 1 ? i("ui.name_your_song") : "Name your " + e.length + " songs"
            }),
            (0, P.jsx)(`p`, {
              className: "m-0 text-[13px] text-text-secondary",
              children: i("ui.this_is_how_it_shows_in")
            })
          ]
        }),
        (0, P.jsx)("div", {
          className: "flex max-h-[50vh] flex-col gap-[16px] overflow-y-auto",
          children: e.map((e, t) => (0, P.jsxs)("div", {
            className: "flex flex-col gap-[8px]",
            children: [
              (0, P.jsx)(n, {
                "aria-label": i("ui.song_name"),
                placeholder: i("ui.song_name"),
                value: o[t]?.title ?? ``,
                maxLength: 200,
                autoFocus: t === 0,
                onChange: e => u(t, "title", e.target.value)
              }),
              (0, P.jsx)(n, {
                size: `sm`,
                "aria-label": i("ui.artist"),
                placeholder: i("ui.artist"),
                value: o[t]?.artists ?? ``,
                maxLength: 200,
                onChange: e => u(t, "artists", e.target.value)
              })
            ]
          }, e.id))
        }),
        (0, P.jsxs)("div", {
          className: "flex gap-[8px]",
          children: [
            (0, P.jsx)(a, {
              type: "button",
              variant: "secondary",
              className: "flex-1 !h-[38px]",
              onClick: () => t(false),
              children: i("ui.keep_as_is")
            }),
            (0, P.jsx)(a, {
              type: "submit",
              variant: "primary",
              className: "flex-1 !h-[38px]",
              disabled: c || o.some(e => !e.title.trim()),
              children: i("ui.save")
            })
          ]
        })
      ]
    })
  })
}
var B = (e, t) => T(S())(e, t),
  V = "downloads",
  H = [];
function U(e) {
  let n = Math.round(e / 1e3);
  return Math.floor(n / 60) + `:` + String(n % 60).padStart(2, `0`)
}
function W(e, t) {
  if (e.length !== 0) {
    if (!D.getState().currentTrack) {
      {
        k.playTrack(e[0], e, V);
        return
      }
    }
    t === "next" ? [...e].reverse().forEach(e => k.playNext(e)) : e.forEach(e => k.addToQueue(e)), f(B(t === "next" ? "ui.playing_next" : "ui.added_to_queue"), "checkmark", {
      description: e.length === 1 ? e[0].title : e.length + " songs"
    })
  }
}
function G({ embedded: e = false }) { let t = z; 
  let { t: f } = E(),
    h = p(e => e.ids),
    b = p(e => e.job),
    x = p(e => e.remove),
    S = p(e => e.importFiles),
    C = (0, N.useRef)(null),
    [T, D] = (0, N.useState)(false),
    [F, I] = (0, N.useState)([]),
    [R, B] = (0, N.useState)(0),
    [G, q] = (0, N.useState)(null),
    [J, Y] = (0, N.useState)(null);
  (0, N.useEffect)(() => {
    let e = false;
    return (async () => {
      {
        let n = await Promise.all([...h].map(e => w.getTrack(e)));
        if (e) return;
        let r = n.filter(e => !!e).sort((e, n) => n.savedAt - e.savedAt).map(e => ({
          id: e.id,
          title: e.title,
          artists: e.artists,
          coverUrl: e.coverUrl ?? ``,
          durationMs: e.durationMs,
          playCount: 0
        }));
        q(r)
      }
    })(), () => {
      e = true
    }
  }, [h, R]);
  let X = (G ?? []).reduce((e, n) => e + (n.durationMs || 0), 0),
    Z = ee(G ?? H, V),
    re = Z.matches ?? (G ?? H).map((e, t) => ({
      track: e,
      index: t
    })),
    ie = new Map((G ?? []).map(e => [e.id, e])),
    Q = (J ?? []).map(e => ie.get(e)).filter(e => !!e),
    ae = e => Y(n => n === null ? n : n.includes(e) ? n.filter(t => t !== e) : [
      ...n,
      e
    ]),
    $ = e => {
      e === "play" && Q.length ? (k.clearQueue(), k.playTrack(Q[0], Q, V)) : W(Q, e === "next" ? "next" : "end"), Y(null)
    };
  return (0, P.jsxs)("div", {
    className: t(e ? 470 : 433),
    children: [
      (0, P.jsxs)("div", {
        className: "px-8 " + t(e ? 528 : 498) + " pb-[24px] flex flex-col gap-[16px]",
        children: [
          (0, P.jsxs)("div", {
            className: "flex flex-col gap-[4px]",
            children: [
              !e && (0, P.jsx)(`h1`, {
                className: "kd-page-title m-0 text-[28px] font-[700] text-text-primary",
                children: f("ui.downloads")
              }),
              (0, P.jsxs)(`p`, {
                className: "m-0 text-[14px] text-text-tertiary",
                children: [
                  G === null ? ` ` : G.length + ` ` + (G.length === 1 ? "song" : "songs") + " · " + Math.round(X / 6e4) + " min · plays offline",
                  b && " · downloading " + (b.done + b.failed) + `/` + b.total
                ]
              })
            ]
          }),
          (0, P.jsxs)("div", {
            className: "flex flex-wrap items-center gap-[7px]",
            children: [
              (0, P.jsxs)(a, {
                onClick: () => G?.length && void k.playTrack(G[0], G, V),
                disabled: !G?.length,
                className: "!h-[38px] !rounded-full px-[16px] flex items-center justify-center gap-[6px] !text-[14px] !font-[600]",
                children: [
                  (0, P.jsx)(A, { size: 16 }),
                  f("ui.play_all")
                ]
              }),
              (0, P.jsx)(a, {
                variant: "outline",
                onClick: () => {
                  G?.length && (k.clearQueue(), k.playShuffled(G, V))
                },
                disabled: !G?.length,
                className: "!h-[38px] !w-[38px] !rounded-full shrink-0 !p-0 flex items-center justify-center text-text-primary",
                title: f("ui.shuffle"),
                children: (0, P.jsx)(u, { size: 16 })
              }),
              (0, P.jsxs)(a, {
                variant: "outline",
                onClick: () => Y(J === null ? [] : null),
                disabled: !G?.length,
                className: "!h-[38px] !rounded-full px-[12px] flex items-center justify-center gap-[6px] !text-[13.5px] !font-[500] text-text-primary",
                children: [
                  (0, P.jsx)(J === null ? r : v, {
                    size: 16
                  }),
                  f(t(J === null ? 464 : 471))
                ]
              }),
              (0, P.jsx)(a, {
                variant: "outline",
                onClick: () => C.current?.click(),
                disabled: T,
                className: "!h-[38px] !w-[38px] !rounded-full shrink-0 !p-0 flex items-center justify-center text-text-primary",
                title: f("ui.import_your_own_audio_files"),
                "aria-label": f("ui.import_your_own_audio_files"),
                children: T ? (0, P.jsx)("span", {
                  className: "h-[16px] w-[16px] animate-spin rounded-full border-2 border-text-tertiary border-t-text-primary"
                }) : (0, P.jsx)(i, { size: 17 })
              }),
              (0, P.jsx)("input", {
                ref: C,
                type: "file",
                accept: g,
                multiple: true,
                className: "hidden",
                onChange: e => {
                  let r = [...e.target.files ?? []];
                  e.target.value = ``, r.length && (D(true), S(r).then(e => I(e)).finally(() => D(false)))
                }
              })
            ]
          }),
          J !== null && (0, P.jsx)(`p`, {
            className: "m-0 text-[13px] text-text-tertiary",
            children: f("ui.tap_songs_in_the_order_you")
          }),
          G !== null && G.length === 0 ? (0, P.jsxs)("div", {
            className: "mt-[28px] flex flex-col items-center gap-[10px] px-[12px] text-center",
            children: [
              (0, P.jsx)("span", {
                className: "flex h-[64px] w-[64px] items-center justify-center rounded-full bg-bg-elevated text-text-secondary",
                children: (0, P.jsx)(s, { size: 28 })
              }),
              (0, P.jsx)(`p`, {
                className: "m-0 text-[17px] font-[600] text-text-primary",
                children: f("ui.no_downloads_yet")
              }),
              (0, P.jsx)(`p`, {
                className: "m-0 max-w-[300px] text-[14px] leading-[1.45] text-text-tertiary",
                children: f("ui.download_a_playlist_an_album_or")
              }),
              (0, P.jsxs)(a, {
                variant: "outline",
                onClick: () => C.current?.click(),
                className: "mt-[6px] !h-[38px] !rounded-full px-[16px] flex items-center gap-[6px] !text-[14px] !font-[500] text-text-primary",
                children: [
                  (0, P.jsx)(i, { size: 16 }),
                  f("ui.import_audio_files")
                ]
              })
            ]
          }) : (0, P.jsxs)("div", {
            className: "flex flex-col",
            children: [
              !!G?.length && (0, P.jsx)(n, {
                value: Z.query,
                onChange: e => Z.setQuery(e.target.value),
                onKeyDown: e => e.key === "Escape" && Z.query && (e.preventDefault(), Z.setQuery(``)),
                placeholder: f("ui.search_downloads"),
                "aria-label": f("ui.search_downloads"),
                icon: (0, P.jsx)(j, { size: 16 }),
                rightSlot: Z.query ? (0, P.jsx)("button", {
                  type: "button",
                  "aria-label": f("ui.clear_search"),
                  onClick: () => Z.setQuery(``),
                  className: "flex shrink-0 cursor-pointer items-center border-none bg-transparent p-0 text-text-tertiary hover:text-text-primary",
                  children: (0, P.jsx)(te, { size: 16 })
                }) : undefined,
                className: "mb-[10px] !h-[38px] w-full max-w-[420px] rounded-lg border-border-primary bg-bg-elevated"
              }),
              Z.matches?.length === 0 && (0, P.jsx)(O, {
                query: Z.activeQuery,
                onClear: () => Z.setQuery(``)
              }),
              re.map(({ track: e, index: n }) => J === null ? (0, P.jsx)(M, {
                id: e.id,
                title: e.title,
                artists: e.artists,
                artistsClickable: false,
                coverUrl: e.coverUrl ?? ``,
                duration: e.durationMs ? U(e.durationMs) : undefined,
                onPlay: () => void k.playTrack(e, G ?? [e], V, null, n),
                onSwipeRight: () => W([e], "end"),
                menuItems: [
                  {
                    id: "add-to-playlist",
                    label: f("ui.add_to_playlist"),
                    icon: (0, P.jsx)(_, { size: 15 }),
                    onClick: () => o.getState().openAddToPlaylist({
                      id: e.id,
                      title: e.title,
                      artists: e.artists,
                      coverUrl: e.coverUrl ?? ``,
                      durationMs: e.durationMs
                    })
                  },
                  ...y(e.id) ? [
                    {
                      id: "rename",
                      label: f("ui.rename"),
                      icon: (0, P.jsx)(l, { size: 15 }),
                      onClick: () => I([e])
                    }
                  ] : [],
                  {
                    id: "play-next",
                    label: f("ui.play_next"),
                    icon: (0, P.jsx)(d, { size: 15 }),
                    onClick: () => W([e], "next")
                  },
                  {
                    id: "add-to-queue",
                    label: f("ui.add_to_queue"),
                    icon: (0, P.jsx)(c, { size: 15 }),
                    onClick: () => W([e], "end")
                  },
                  {
                    id: "remove-download",
                    label: f("ui.remove_download"),
                    icon: (0, P.jsx)(m, { size: 15 }),
                    danger: true,
                    onClick: () => void x([e])
                  }
                ]
              }, e.id) : (0, P.jsx)(K, {
                track: e,
                order: J.indexOf(e.id),
                onToggle: () => ae(e.id)
              }, e.id))
            ]
          })
        ]
      }),
      J !== null && Q.length > 0 && (0, P.jsxs)("div", {
        className: "sticky bottom-0 z-10 flex flex-wrap items-center gap-[8px] border-t border-border-primary bg-bg-primary/95 px-8 py-[12px] backdrop-blur",
        children: [
          (0, P.jsxs)("span", {
            className: "mr-auto text-[13.5px] text-text-secondary",
            children: [
              Q.length,
              ` `,
              Q.length === 1 ? "song" : "songs"
            ]
          }),
          (0, P.jsxs)(a, {
            onClick: () => $("play"),
            className: "!h-[34px] px-[14px] flex items-center gap-[6px] !text-[13px]",
            children: [
              (0, P.jsx)(A, { size: 14 }),
              f("ui.play_these")
            ]
          }),
          (0, P.jsxs)(a, {
            variant: "outline",
            onClick: () => $("next"),
            className: "!h-[34px] px-[12px] flex items-center gap-[6px] !text-[13px] text-text-primary",
            children: [
              (0, P.jsx)(d, { size: 14 }),
              f("ui.play_next")
            ]
          }),
          (0, P.jsxs)(a, {
            variant: "outline",
            onClick: () => $("end"),
            className: "!h-[34px] px-[12px] flex items-center gap-[6px] !text-[13px] text-text-primary",
            children: [
              (0, P.jsx)(c, { size: 14 }),
              f("ui.add_to_queue")
            ]
          })
        ]
      }),
      (0, P.jsx)(ne, {
        songs: F,
        onDone: e => {
          I([]), e && B(e => e + 1)
        }
      })
    ]
  })
}
function K({ track: e, order: t, onToggle: n }) { let r = z; 
  let i = t >= 0;
  return (0, P.jsxs)("button", {
    type: "button",
    onClick: n,
    className: "flex w-full items-center gap-[12px] rounded-[8px] border-none px-[8px] py-[6px] text-left " + r(i ? 432 : 446),
    children: [
      (0, P.jsx)("span", {
        className: "flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full text-[12px] font-[600] " + r(i ? 467 : 527),
        children: i ? t + 1 : (0, P.jsx)(h, { size: 12 })
      }),
      e.coverUrl ? (0, P.jsx)("img", {
        src: e.coverUrl,
        alt: ``,
        className: "h-[40px] w-[40px] shrink-0 rounded-md object-cover"
      }) : (0, P.jsx)("span", {
        className: "h-[40px] w-[40px] shrink-0 rounded-md bg-white/10"
      }),
      (0, P.jsxs)("span", {
        className: "min-w-0",
        children: [
          (0, P.jsx)("span", {
            className: "block truncate text-[14px] text-text-primary",
            children: e.title
          }),
          (0, P.jsx)("span", {
            className: "block truncate text-[12px] text-text-tertiary",
            children: e.artists
          })
        ]
      })
    ]
  })
}
export { G as default };


// ---- restored string decoders (copied from original bundle) ----
function z(e,t){let n=R();return z=function(e,t){return e-=401,n[e]},z(e,t)}
function R(){let e=`ui.tap_songs_in_the_order_you,downloads,title,target,outline,includes,span,ui.clear_search,ui.playing_next,ui.shuffle,getTrack,click,ui.search_downloads,block truncate text-[12px] text-text-tertiary,durationMs,!h-[34px] px-[14px] flex items-center gap-[6px] !text-[13px],playTrack,all,song,coverUrl,sort,remove-download,playNext,div,flex flex-wrap items-center gap-[7px],input,button,importFiles,next,add-to-queue, min · plays offline,bg-white/10,h-full w-full overflow-y-auto overflow-x-hidden,padStart,ui.import_your_own_audio_files,flex shrink-0 cursor-pointer items-center border-none bg-transparent p-0 text-text-tertiary hover:text-text-primary,ui.add_to_queue,mt-[28px] flex flex-col items-center gap-[10px] px-[12px] text-center,m-0 text-[14px] text-text-tertiary,ui.downloads,remove,Escape,hidden,flex w-full items-center gap-[12px] rounded-[8px] border-none px-[8px] py-[6px] text-left ,play,bg-transparent,rename,then,!h-[38px] !rounded-full px-[12px] flex items-center justify-center gap-[6px] !text-[13.5px] !font-[500] text-text-primary,activeQuery,files,ui.play_next,ZWIFT,artists,checkmark,job,filter,mb-[10px] !h-[38px] w-full max-w-[420px] rounded-lg border-border-primary bg-bg-elevated,h-[40px] w-[40px] shrink-0 rounded-md object-cover,file,!h-[34px] px-[12px] flex items-center gap-[6px] !text-[13px] text-text-primary,value,failed,ui.queue, · downloading ,ui.play_these,bg-emerald-500 text-black,songs,getState,w-full,ui.cancel,ui.download_a_playlist_an_album_or, · ,ui.remove_download,setQuery,ui.play_all,finally,forEach,currentTrack,indexOf,matches,m-0 text-[13px] text-text-tertiary,key,h-[16px] w-[16px] animate-spin rounded-full border-2 border-text-tertiary border-t-text-primary,m-0 text-[17px] font-[600] text-text-primary,ui.no_downloads_yet,!h-[38px] !w-[38px] !rounded-full shrink-0 !p-0 flex items-center justify-center text-text-primary,preventDefault,kd-page-title m-0 text-[28px] font-[700] text-text-primary,query,openAddToPlaylist,addToQueue,flex flex-col,ZGoPa,length,flex flex-col gap-[4px],mt-[6px] !h-[38px] !rounded-full px-[16px] flex items-center gap-[6px] !text-[14px] !font-[500] text-text-primary,pt-[24px],current,flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full text-[12px] font-[600] ,clearQueue,px-8 ,ui.add_to_playlist,floor,get,add-to-playlist,ids,ui.added_to_queue,block truncate text-[14px] text-text-primary,img,nBNED,total,done,mr-auto text-[13.5px] text-text-secondary,round,play-next, songs,flex h-[64px] w-[64px] items-center justify-center rounded-full bg-bg-elevated text-text-secondary,reverse,savedAt,map,ui.import_audio_files,m-0 max-w-[300px] text-[14px] leading-[1.45] text-text-tertiary, pb-[24px] flex flex-col gap-[16px],playShuffled,h-[40px] w-[40px] shrink-0 rounded-md bg-white/10,border border-border-primary text-transparent,pt-[8px],min-w-0,ui.rename,sticky bottom-0 z-10 flex flex-wrap items-center gap-[8px] border-t border-border-primary bg-bg-primary/95 px-8 py-[12px] backdrop-blur,reduce,AnjgH,end,!h-[38px] !rounded-full px-[16px] flex items-center justify-center gap-[6px] !text-[14px] !font-[600]`.split(`,`);return R=function(){return e},R()}
