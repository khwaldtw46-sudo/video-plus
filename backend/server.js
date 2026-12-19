import express from "express";
import { URL } from "node:url";

const app = express();
app.use(express.json({ limit: "32kb" }));

const PORT = process.env.PORT || 3000;
const DIRECT_EXT = /\\.(mp4|webm|mov|m4v|mp3|m4a|aac|ogg)$/i;
const SOCIAL_HOSTS = new Set([
  "instagram.com", "www.instagram.com",
  "facebook.com", "www.facebook.com", "fb.watch",
  "youtube.com", "www.youtube.com", "youtu.be"
]);

function classify(raw) {
  let u;
  try { u = new URL(raw); } catch { return { ok: false, error: "رابط غير صالح" }; }
  if (u.protocol !== "https:") return { ok: false, error: "يُقبل HTTPS فقط" };
  const host = u.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".local") ||
      /^\\d{1,3}(\\.\\d{1,3}){3}$/.test(host) ||
      host.includes(":")) {
    return { ok: false, error: "هذا النطاق غير مسموح" };
  }
  if (DIRECT_EXT.test(u.pathname)) {
    return { ok: true, kind: "direct", title: "ملف وسائط مباشر", mediaUrl: u.toString(),
      formats: ["play", "download"] };
  }
  if (SOCIAL_HOSTS.has(host)) {
    const platform = host.includes("instagram") ? "instagram" :
      (host.includes("facebook") || host === "fb.watch") ? "facebook" : "youtube";
    return { ok: true, kind: "social", platform, mediaUrl: null,
      formats: ["open", "save_link"],
      message: "رابط المنشور معروف، لكن المنصة لا توفر ملف الفيديو للتنزيل عبر هذا الرابط وحده. يمكن فتح المنشور أو حفظ رابطه." };
  }
  return { ok: false, error: "نوع الرابط غير مدعوم حالياً" };
}

app.get("/healthz", (_req, res) => res.json({ ok: true, service: "video-plus-api", version: "1.0.0" }));
app.post("/api/resolve", (req, res) => {
  const link = req.body?.url;
  if (typeof link !== "string" || link.length > 2048) {
    return res.status(400).json({ ok: false, error: "أرسل رابطاً صحيحاً" });
  }
  const result = classify(link.trim());
  return res.status(result.ok ? 200 : 422).json(result);
});
app.listen(PORT, "0.0.0.0", () => console.log("Video Plus API listening on " + PORT));
