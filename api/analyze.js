// Fasal Doctor AI proxy (Vercel serverless function).
// The Gemini key lives ONLY in the GEMINI_API_KEY environment variable.
const ALLOWED_ORIGINS = ["https://sultancodesss.github.io", "https://faster-doctor.vercel.app"];
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash", "gemini-2.5-flash-lite"];
const MODEL_ERR = /not found|NOT_FOUND|not supported|no longer available|deprecated|not available|does not exist|invalid model/i;
const MAX_B64 = 1500000;       // ~1.1 MB image after on-device compression
const MAX_PROMPT = 4000;
const PER_MIN = 6, PER_DAY = 60; // per IP (best effort: memory resets on cold start)
const hits = new Map();

function limited(ip) {
  const now = Date.now();
  const h = (hits.get(ip) || []).filter(t => now - t < 86400000);
  const minute = h.filter(t => now - t < 60000).length;
  if (minute >= PER_MIN || h.length >= PER_DAY) { hits.set(ip, h); return true; }
  h.push(now); hits.set(ip, h);
  if (hits.size > 5000) hits.clear();
  return false;
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin;
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Vary", "Origin");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: { message: "POST only" } });
  if (!ALLOWED_ORIGINS.includes(origin)) return res.status(403).json({ error: { message: "Origin not allowed" } });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: { message: "Server key not configured" } });

  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  if (limited(ip)) return res.status(429).json({ error: { message: "Too many requests. Please wait a minute and try again." } });

  const b = req.body && typeof req.body === "object" ? req.body : {};
  const okMime = ["image/jpeg", "image/png", "image/webp"].includes(b.mime);
  if (!okMime || typeof b.data !== "string" || b.data.length > MAX_B64 || typeof b.prompt !== "string" || b.prompt.length > MAX_PROMPT) {
    return res.status(400).json({ error: { message: "Invalid or too large request" } });
  }
  const payload = {
    contents: [{ parts: [{ text: b.prompt }, { inline_data: { mime_type: b.mime, data: b.data } }] }],
    generationConfig: { responseMimeType: "application/json" }
  };
  let last = { error: { message: "No model available" } }, status = 502;
  for (const m of MODELS) {
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + m + ":generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify(payload)
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) return res.status(200).json(j);
      last = j; status = r.status;
      const msg = (j && j.error && j.error.message) || "";
      if (!MODEL_ERR.test(msg)) break;
    } catch (e) { last = { error: { message: "Upstream error" } }; }
  }
  return res.status(status).json(last);
};
