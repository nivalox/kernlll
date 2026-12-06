import { c as e } from "./api-DjjkVni7.js";
import { n as t, t as n } from "./dist-BNDKKBMl.js";
var i = t("FileInbox");
async function a() {
  let { files: a } = await i.take();
  if (!a.length) return;
  let o = [];
  for (let e of a) try {
    let r = await (await fetch(n.convertFileSrc(e.path))).blob();
    o.push(new File([r], e.name, { type: r.type }))
  } catch {} await e.getState().importFiles(o)
}
function s() {
  if (!n.isNativePlatform()) return;
  let t = () => void a().catch(() => {});
  i.addListener("files", t).catch(() => {}), t()
}
export { s as startFileInbox };
