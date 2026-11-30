const fs = require("fs");
const path = require("path");
const express = require("express");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  const publicIndex = path.join(__dirname, "public", "index.html");
  const rootHtml = path.join(__dirname, "VoiceGov.html");

  if (fs.existsSync(publicIndex)) {
    return res.sendFile(publicIndex);
  }
  if (fs.existsSync(rootHtml)) {
    return res.sendFile(rootHtml);
  }
  return res.status(404).send("VoiceGov UI file not found.");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    appEnv: process.env.APP_ENV || "demo",
    hasOpenAiKey: Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim()),
    hasGoogleKey: Boolean(process.env.GOOGLE_API_KEY && process.env.GOOGLE_API_KEY.trim())
  });
});

app.post("/api/ai-assist", (req, res) => {
  const apiKey = (process.env.OPENAI_API_KEY || process.env.GOOGLE_API_KEY || "").trim();
  if (!apiKey) {
    return res.status(200).json({
      ok: false,
      message: "API key not set. Running in offline demo mode without external keys."
    });
  }
  return res.json({
    ok: true,
    message: "External AI key detected."
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`VoiceGov server listening on http://0.0.0.0:${PORT}`);
});