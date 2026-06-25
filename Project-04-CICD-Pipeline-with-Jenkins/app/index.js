const http = require("http");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Build #47 — SUCCESS</title>
<style>
  :root {
    --ink: #0B0D10;
    --panel: #151920;
    --panel-edge: #232932;
    --text: #E8E6E1;
    --text-dim: #8A8F98;
    --signal: #D2492E;
    --pass: #4ADE80;
    --pending: #2C313A;
  }

  * { box-sizing: border-box; }

  body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--ink);
    background-image:
      radial-gradient(circle at 50% 0%, rgba(210, 73, 46, 0.08), transparent 60%);
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    color: var(--text);
    padding: 24px;
  }

  .card {
    width: 100%;
    max-width: 560px;
    background: var(--panel);
    border: 1px solid var(--panel-edge);
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 20px 60px -20px rgba(0, 0, 0, 0.6);
  }

  .card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--panel-edge);
  }

  .repo {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    color: var(--text-dim);
  }

  .build-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.08em;
    padding: 4px 10px;
    border-radius: 100px;
    background: rgba(74, 222, 128, 0.12);
    color: var(--pass);
    border: 1px solid rgba(74, 222, 128, 0.3);
    opacity: 0;
    animation: badgeIn 0.4s ease forwards 3.6s;
  }

  .pipeline {
    display: flex;
    padding: 28px 20px 22px;
    gap: 6px;
  }

  .stage {
    flex: 1;
    text-align: center;
  }

  .stage-bar {
    height: 4px;
    border-radius: 4px;
    background: var(--pending);
    margin-bottom: 10px;
    position: relative;
    overflow: hidden;
  }

  .stage-bar::after {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--signal);
    transform: scaleX(0);
    transform-origin: left;
    animation: fillBar 0.5s ease forwards;
  }

  .stage:nth-child(1) .stage-bar::after { animation-delay: 0.1s; background: var(--pass); }
  .stage:nth-child(2) .stage-bar::after { animation-delay: 0.7s; background: var(--pass); }
  .stage:nth-child(3) .stage-bar::after { animation-delay: 1.3s; background: var(--pass); }
  .stage:nth-child(4) .stage-bar::after { animation-delay: 1.9s; background: var(--pass); }
  .stage:nth-child(5) .stage-bar::after { animation-delay: 2.5s; background: var(--pass); }
  .stage:nth-child(6) .stage-bar::after { animation-delay: 3.1s; background: var(--pass); }

  .stage-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.04em;
    color: var(--text-dim);
    text-transform: uppercase;
    opacity: 0;
    animation: labelIn 0.3s ease forwards;
  }

  .stage:nth-child(1) .stage-label { animation-delay: 0.2s; }
  .stage:nth-child(2) .stage-label { animation-delay: 0.8s; }
  .stage:nth-child(3) .stage-label { animation-delay: 1.4s; }
  .stage:nth-child(4) .stage-label { animation-delay: 2.0s; }
  .stage:nth-child(5) .stage-label { animation-delay: 2.6s; }
  .stage:nth-child(6) .stage-label { animation-delay: 3.2s; }

  .console {
    margin: 0 20px 24px;
    background: var(--ink);
    border: 1px solid var(--panel-edge);
    border-radius: 6px;
    padding: 18px;
    min-height: 64px;
    display: flex;
    align-items: center;
  }

  .console-text {
    font-family: 'JetBrains Mono', monospace;
    font-size: 14px;
    color: var(--pass);
    white-space: nowrap;
    overflow: hidden;
    border-right: 2px solid var(--pass);
    width: 0;
    animation:
      typeOut 0.9s steps(32, end) forwards 3.6s,
      blink 0.8s step-end infinite 3.6s;
  }

  .card-foot {
    display: flex;
    justify-content: space-between;
    padding: 14px 20px 18px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--text-dim);
    border-top: 1px solid var(--panel-edge);
  }

  @keyframes fillBar { to { transform: scaleX(1); } }
  @keyframes labelIn { to { opacity: 1; } }
  @keyframes badgeIn { to { opacity: 1; } }
  @keyframes typeOut { to { width: 32ch; } }
  @keyframes blink { 50% { border-color: transparent; } }

  @media (prefers-reduced-motion: reduce) {
    .stage-bar::after, .stage-label, .build-badge { animation: none !important; opacity: 1 !important; transform: scaleX(1) !important; }
    .console-text { animation: none !important; width: 32ch !important; border-right-color: transparent; }
  }

  @media (max-width: 480px) {
    .stage-label { font-size: 8px; }
    .pipeline { padding: 22px 14px 18px; gap: 4px; }
  }
</style>
</head>
<body>
  <main class="card" role="main" aria-label="Jenkins build result">
    <div class="card-head">
      <span class="repo">jenkins / main</span>
      <span class="build-badge">PASSED</span>
    </div>

    <div class="pipeline" aria-hidden="true">
      <div class="stage"><div class="stage-bar"></div><div class="stage-label">Checkout</div></div>
      <div class="stage"><div class="stage-bar"></div><div class="stage-label">Install</div></div>
      <div class="stage"><div class="stage-bar"></div><div class="stage-label">Build</div></div>
      <div class="stage"><div class="stage-bar"></div><div class="stage-label">Test</div></div>
      <div class="stage"><div class="stage-bar"></div><div class="stage-label">Deploy</div></div>
      <div class="stage"><div class="stage-bar"></div><div class="stage-label">Live</div></div>
    </div>

    <div class="console">
      <span class="console-text">Hello from Jenkins CI/CD Pipeline!</span>
    </div>

    <div class="card-foot">
      <span>#47</span>
      <span>port :3000</span>
    </div>
  </main>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(html);
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});