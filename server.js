const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  const now = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
  const hostname = os.hostname();

  res.send(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Deployed with Coolify</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff;
      padding: 24px;
    }
    .card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 24px;
      padding: 48px 56px;
      text-align: center;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
      max-width: 520px;
    }
    .rocket { font-size: 72px; line-height: 1; margin-bottom: 16px; }
    h1 { font-size: 32px; font-weight: 700; margin-bottom: 12px; }
    p.subtitle { font-size: 18px; opacity: 0.85; margin-bottom: 32px; }
    .meta {
      display: grid;
      gap: 12px;
      text-align: left;
      font-size: 14px;
    }
    .meta div {
      background: rgba(0, 0, 0, 0.15);
      padding: 12px 16px;
      border-radius: 12px;
      display: flex;
      justify-content: space-between;
      gap: 16px;
    }
    .meta span:first-child { opacity: 0.7; }
    .meta span:last-child { font-weight: 600; font-family: monospace; }
  </style>
</head>
<body>
  <div class="card">
    <div class="rocket">🚀</div>
    <h1>Deployed with Coolify</h1>
    <p class="subtitle">Sua aplicação está no ar!</p>
    <div class="meta">
      <div><span>Hora do servidor</span><span>${now}</span></div>
      <div><span>Hostname</span><span>${hostname}</span></div>
      <div><span>Porta</span><span>${PORT}</span></div>
    </div>
  </div>
</body>
</html>`);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor rodando em http://0.0.0.0:${PORT}`);
});
