import { r as e } from "./rolldown-runtime-B0Z9INg1.js";
var t = 0;
function n(e) {
  let i = typeof e == "number" ? e : typeof e == "string" ? Date.parse(e) : e.getTime();
  return !Number.isNaN(i) && i > 0 && (t = i - Date.now(), typeof window < `u` && window.linerElectron?.syncServerTime && window.linerElectron.syncServerTime(i).catch(() => {})), t
}
"https://kernl-api.00msingh0911.workers.dev";
var c = new Set(["localhost", "127.0.0.1", "[::1]"]);
function l(e) {
  try {
    let { protocol: n, hostname: r } = new URL(e);
    return n === "https:" || n === "http:" && c.has(r)
  } catch { return false;
  }
}
function u(e) {
  let n = e?.trim().replace(/\/+$/, ``);
  return n && l(n) ? n : "https://kernl-api.00msingh0911.workers.dev"
}
var d = u("https://kernl-api.00msingh0911.workers.dev");
function f() {
  return d
}
var p = e({
  clearAuthSession: () => j,
  getAccessToken: () => w,
  getAuthSession: () => S,
  getSessionExpiryMs: () => T,
  getValidAccessToken: () => E,
  refreshAuthSession: () => D,
  setAuthSession: () => C
});
var g = "liner_auth_session", _ = null, v = null;
function b() {
  if (typeof window > `u`) return null;
  try {
    let t = localStorage.getItem(g);
    return t ? JSON.parse(t) : null
  } catch { return null }
}
function x() {
  typeof window < `u` && window.dispatchEvent(new Event("auth:changed"))
}
function S() {
  return _ ||= b(), _
}
typeof window < `u` && window.addEventListener("storage", e => {
  e.key === g && (_ = b(), x())
});
function C(e) {
  _ = e, typeof window < `u` && (e ? localStorage.setItem(g, JSON.stringify(e)) : localStorage.removeItem(g)), x()
}
function w() {
  return S()?.accessToken ?? null
}
function T(e) {
  if (!e) return null;
  if (e.accessTokenExpiresAt) {
    let n = typeof e.accessTokenExpiresAt == "number" ? e.accessTokenExpiresAt : new Date(e.accessTokenExpiresAt).getTime();
    if (!isNaN(n) && n > 0) return n < 1e10 ? n * 1e3 : n
  }
  if (e.expiresAt) {
    {
      let n = typeof e.expiresAt == "number" ? e.expiresAt < 1e10 ? e.expiresAt * 1e3 : e.expiresAt : new Date(e.expiresAt).getTime();
      if (!isNaN(n) && n > 0) return n
    }
  }
  return null
}
async function E() {
  if (v) return (await v)?.accessToken ?? S()?.accessToken ?? null;
  let t = S();
  if (!t?.accessToken) return null;
  let n = T(t);
  if (n !== null && n - Date.now() < 12e4) {
    let r = await D();
    return r?.accessToken ? r.accessToken : n > Date.now() ? t.accessToken : null
  }
  return t.accessToken
}
function D() {
  if (v) return v;
  let t = S();
  return t?.refreshToken ? (v = (async () => {
    try {
      let e = await O(t.refreshToken);
      if (e.status === 401 || e.status === 403) {
        let r = k(t.refreshToken);
        if (r) return r;
        let i = await A(e);
        if (e = await O(t.refreshToken), e.status === 401 || e.status === 403) {
          {
            let r = k(t.refreshToken);
            if (r) return r;
            let a = await A(e);
            return console.warn("[Auth] signed out: refresh rejected twice (" + i + `; ` + a + `)`), S()?.refreshToken === t.refreshToken && C(null), null
          }
        }
      }
      if (!e.ok) return console.warn("[Auth] refresh failed with " + e.status + ", keeping the session"), null;
      let r = await e.json(),
        i = {...t, ...r, user: r.user || t.user };
      return C(i), i
    } catch (e) {
      return console.error("[Auth] refreshAuthSession request failed:", e), null
    } finally {
      v = null
    }
  })(), v) : Promise.resolve(null)
}
async function O(e) {
  let r = JSON.stringify({ refreshToken: e }),
    i = await fetch(f() + "/v1/auth/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: r
    }),
    a = i.headers?.get?.("date");
  return a && n(a), i
}
function k(e) {
  let n = b();
  return n?.refreshToken && n.refreshToken !== e ? (_ = n, x(), n) : null
}
async function A(e) {
  try {
    {
      let n = await e.clone?.().json?.(),
        r = typeof n?.code == "string" ? n.code : ``,
        i = typeof n?.message == "string" ? n.message : typeof n?.error == "string" ? n.error : ``;
      return [String(e.status), r, i].filter(Boolean).join(` `)
    }
  } catch { return String(e.status);
  }
}
async function j() {
  let t = S(), r = T(t);
  if (t && r !== null && r <= Date.now() && (t = await D() ?? t), C(null), !t?.refreshToken) return;
  let i = JSON.stringify({
      refreshToken: t.refreshToken
    }),
    a = await fetch(f() + "/v1/auth/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + t.accessToken
      },
      body: i
    }).catch(() => undefined);
  if (a?.headers) {
    let t = a.headers?.get?.("date");
    t && n(t)
  }
}
export { T as a, C as c, S as i, f as l, j as n, E as o, w as r, D as s, p as t, n as u };
