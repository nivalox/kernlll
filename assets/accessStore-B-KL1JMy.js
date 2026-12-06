const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = [
  "assets/auth-session-BYiLITTA.js",
  "assets/rolldown-runtime-B0Z9INg1.js",
  "assets/index-BVCYeV0Z.js",
  "assets/storage-4d__Tfj_.js",
  "assets/api-DjjkVni7.js",
  "assets/preload-helper-Czpn1I53.js",
  "assets/localSongs-D4PWm8Ls.js",
  "assets/dist-BNDKKBMl.js",
  "assets/en-Mk9Jo4dk.js",
  "assets/playerStore-BIAxWcUv.js",
  "assets/haptics-Bab_3E7O.js",
  "assets/index-Dg-NJuZW.css",
  "assets/usageReporter-BEGY-HHl.js"
]))) => i.map(i => d[i]);
import { r as e } from "./rolldown-runtime-B0Z9INg1.js";
import { a as t, i as n } from "./storage-4d__Tfj_.js";
import { t as r } from "./preload-helper-Czpn1I53.js";
import { i, o as a } from "./auth-session-BYiLITTA.js";
import { n as o, t as s } from "./dist-BNDKKBMl.js";
import { n as c } from "./playerStore-BIAxWcUv.js";
function l() {
  return true
}
var u = `1.0811`,
  d = `4a0570b`,
  f = `V1.0811`,
  m = o("LocalNotify");
var _ = false;
async function v() {
  if (!s.isNativePlatform() || _) return false;
  _ = true;
  try {
    return (await m.requestPermission()).granted
  } catch { return false }
}
async function y(e, t, n) {
  if (!s.isNativePlatform()) return false;
  try {
    return await m.notify({
      title: e,
      body: t,
      id: n
    }), true
  } catch { return false }
}
var S = o("DeviceId"), C = "liner:device-id", w = null;
function E() {
  try {
    let t = localStorage.getItem(C);
    if (t && t !== "unknown-device") return t;
    let n = crypto.randomUUID();
    return localStorage.setItem(C, n), n
  } catch { return crypto.randomUUID() }
}
function D() {
  return w ||= s.isNativePlatform() ? S.get().then(t => t.id && t.id !== "unknown-device" ? t.id : E()).catch(() => E()) : Promise.resolve(E()), w
}
var O = e({
  ACCESS_URL: () => j,
  AccessError: () => P,
  accessEnabled: () => M,
  accessErrorMessage: () => R,
  accessFetch: () => L,
  accessRequest: () => I,
  startAccessChecks: () => J,
  usableKeyServerSignIn: () => H,
  useAccessStore: () => K
});
var j = "https://mymusic-keys.00msingh0911.workers.dev"["replace"](/\/+$/, ``),
  M = () => j !== ``,
  N = 6048e5,
  P = class extends Error {
    ["status"];
    ["code"];
    constructor(e, t, n) {
      super(n), this.status = e, this.code = t
    }
  };
async function F() {
  if (!l()) return {};
  let t = !!i(), n = await a();
  if (t && !n && i()) throw Error("Could not refresh the account session.");
  return n ? { "X-Liner-Token": n } : {}
}
async function I(e, t, n = {}) {
  let i = await L(e, t, n),
    a = await i.json().catch(() => ({}));
  if (!i.ok) throw new P(i.status, a.code ?? "error", a.error ?? "Error " + i.status);
  return a
}
async function L(e, t, n = {}) {
  return fetch(`` + j + e, {
    signal: n.signal,
    method: n.method ?? "POST",
    headers: {
      Authorization: "Bearer " + t,
      "Content-Type": "application/json",
      "X-Device-Id": await D(),
      "X-Kernl-Release": f,
      ...await F(),
      ...n.headers
    },
    body: n.body === undefined ? n.method === "GET" ? undefined : `{}` : JSON.stringify(n.body)
  })
}
function R(e) {
  if (e instanceof P) return e.message;
  let n = z(e);
  return "Couldn't reach the key server" + (n ? ` (` + n + `)` : ``) + ". Check your connection."
}
function z(e) {
  return (e instanceof Error ? e.message : typeof e == "string" ? e : ``).replace(/^Network request failed:\s*/, ``).replace(/[.\s]+$/, ``).slice(0, 160)
}
var B = false;
function V(e, t) {
  B || (B = true, setTimeout(() => {
    (async () => {
      for (let e of t) document.visibilityState !== "visible" && await y("Message from " + e.from, e.text, "key-message-" + e.id) || window.alert("Message from " + e.from + ":\n\n" + e.text);
      B = false, I("/v1/messages/read", e, {
        body: { ids: t.map(e => e.id) }
      }).catch(() => {})
    })()
  }, 500))
}
function H(e) {
  return !l() && !!e && typeof e == "object" && "accessToken" in e
}
async function W(e) {
  if (!H(e)) return;
  let [{ setAuthSession: n }, { useAuthStore: i }] = await Promise.all([
    r(() => import (`./auth-session-BYiLITTA.js`).then(e => e.t), __vite__mapDeps([
      0,
      1
    ])),
    r(() => import (`./index-BVCYeV0Z.js`).then(e => e.t), __vite__mapDeps([
      2,
      1,
      3,
      4,
      5,
      6,
      7,
      8,
      0,
      9,
      10,
      11
    ]))
  ]);
  if (i.getState().status === "authenticated") return;
  let a = e;
  n(a), i.setState({
    status: "authenticated",
    user: a.user
  }), window.dispatchEvent(new Event("library:changed"))
}
function G() {
  let t = c.getState();
  (t.status === "playing" || t.status === "loading") && t.dispatch({
    type: "PAUSE_REQUESTED",
    source: "access key check failed"
  })
}
var K = t()(n((e, t) => ({
    key: ``,
    account: null,
    verifiedUserId: null,
    role: null,
    label: ``,
    lastOkAt: 0,
    status: M() ? "needs_key" : "disabled",
    error: null,
    async submitKey(t) {
      let r = i()?.user?.id ?? null;
      e({ status: "checking", error: null });
      try {
        let a = await I("/v1/check", t.trim());
        if (l() && (i()?.user?.id ?? null) !== r) return false;
        if (l() && a.preflight) throw new P(401, "signed_out", "Sign in with the account that owns this key.");
        return await W(a.liner).catch(() => {}), e({
          key: a.replacedBy || t.trim(),
          role: a.role,
          label: a.label,
          account: a.account ?? null,
          verifiedUserId: r,
          lastOkAt: Date.now(),
          status: `ok`,
          error: null
        }), true
      } catch (t) {
        return t instanceof P || console.warn("[Access] key check failed: " + z(t)), e({
          status: "needs_key",
          error: R(t)
        }), false
      }
    },
    async check() {
      if (!M()) {
        e({ status: "disabled" });
        return
      }
      let { key: r, lastOkAt: a, verifiedUserId: o } = t(),
        s = i()?.user?.id ?? null,
        c = () => t().key === r && (i()?.user?.id ?? null) === s;
      if (l() && !s) {
        {
          e({ status: "needs_key" });
          return
        }
      }
      if (!r) {
        {
          e({ status: "needs_key" });
          return
        }
      }
      try {
        let i = await I("/v1/check", r);
        if (!c()) return;
        if (l() && i.preflight) throw new P(401, "signed_out", "Sign in with the account that owns this key.");
        await W(i.liner).catch(() => {});
        let a = i.replacedBy && t().key === r ? i.replacedBy : t().key;
        e({
          key: a,
          role: i.role,
          label: i.label,
          account: i.account ?? null,
          verifiedUserId: s,
          lastOkAt: Date.now(),
          status: `ok`,
          error: null
        }), i.messages?.length && V(a, i.messages)
      } catch (t) {
        if (!c()) return;
        t instanceof P && (t.status === 401 || t.status === 403) ? (G(), e({
          status: "denied",
          error: t.message,
          role: null,
          account: null,
          verifiedUserId: null,
          lastOkAt: 0
        })) : (!l() || o === s) && Date.now() - a < N ? e({
          status: `ok`
        }) : (G(), e({
          status: "unverified",
          error: "Connect to the internet so the app can check your key."
        }))
      }
    },
    async linkKey(t) {
      let r = t.trim();
      if (!r) throw Error("Type a key first.");
      try {
        let t = await I("/v1/account/link", r);
        e({
          key: r,
          role: t.role,
          label: t.label,
          account: t.account,
          verifiedUserId: i()?.user?.id ?? null,
          lastOkAt: Date.now(),
          status: `ok`,
          error: null
        })
      } catch (e) {
        throw Error(R(e))
      }
    },
    forgetKey() {
      G(), e({
        key: ``,
        account: null,
        verifiedUserId: null,
        role: null,
        label: ``,
        lastOkAt: 0,
        status: M() ? "needs_key" : "disabled",
        error: null
      })
    }
  }), {
    name: "liner:access",
    partialize: e => ({
      key: e.key,
      role: e.role,
      label: e.label,
      lastOkAt: e.lastOkAt,
      account: e.account,
      verifiedUserId: e.verifiedUserId
    }),
    onRehydrateStorage: () => e => {
      e && (e.status = M() ? e.key && (!l() || e.verifiedUserId && e.verifiedUserId === i()?.user?.id) && Date.now() - e.lastOkAt < N ? `ok` : e.key ? "checking" : "needs_key" : "disabled")
    }
  })),
  q = false;
function J() {
  if (q || !M()) return;
  q = true;
  let t = () => void K.getState().check();
  t(), r(() => import (`./index-BVCYeV0Z.js`).then(e => e.t), __vite__mapDeps([
    2,
    1,
    3,
    4,
    5,
    6,
    7,
    8,
    0,
    9,
    10,
    11
  ])).then(({ useAuthStore: n }) => n.subscribe((n, r) => {
    (n.status !== r.status || n.user?.id !== r.user?.id) && (n.status === "authenticated" ? t() : n.status === "anonymous" && K.setState({
      account: null
    }))
  })), setInterval(() => {
    document.visibilityState === "visible" && t()
  }, 6e4);
  let n = () => s.isNativePlatform() && document.visibilityState === "hidden" && c.getState().status === "playing";
  setInterval(() => {
    n() || t()
  }, 3e5), s.isNativePlatform() && setInterval(() => {
    n() && t()
  }, 6e4), v(), document.addEventListener("visibilitychange", () => {
    document.visibilityState === "visible" && t()
  }), window.addEventListener("online", t), r(() => import (`./usageReporter-BEGY-HHl.js`), __vite__mapDeps([
    12,
    9,
    1,
    3
  ])).then(t => t.startUsageReports()), r(() => import (`./index-BVCYeV0Z.js`).then(e => e.t), __vite__mapDeps([
    2,
    1,
    3,
    4,
    5,
    6,
    7,
    8,
    0,
    9,
    10,
    11
  ])).then(({ useAuthStore: t }) => t.subscribe((t, n) => {
    n.status === "authenticated" && t.status === "anonymous" && K.getState().forgetKey()
  }))
}
export {
  I as a,
  K as c,
  d,
  f,
  L as i,
  D as l,
  M as n,
  O as o,
  l as p,
  R as r,
  J as s,
  j as t,
  u
};
