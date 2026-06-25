const express = require("express");
const pc = require("picocolors");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve an enhanced HTML page with CSS animations and colors
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Kubernetes Project 05</title>
        <style>
            :root {
                --bg-color: #0f172a;
                --text-color: #f8fafc;
                --k8s-blue: #326ce5;
                --accent-color: #10b981;
            }
            body {
                margin: 0;
                padding: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                background-color: var(--bg-color);
                font-family: system-ui, -apple-system, sans-serif;
                color: var(--text-color);
                overflow: hidden;
            }
            .container {
                text-align: center;
                padding: 2rem;
                border-radius: 12px;
                background: rgba(255, 255, 255, 0.03);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
                animation: fadeIn 1s ease-out;
            }
            h1 {
                font-size: 2.5rem;
                margin-bottom: 1rem;
                background: linear-gradient(135deg, var(--k8s-blue), var(--accent-color));
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                animation: pulse 3s infinite alternate;
            }
            p {
                color: #94a3b8;
                font-size: 1.1rem;
                letter-spacing: 0.05em;
            }
            .status-badge {
                display: inline-block;
                margin-top: 1.5rem;
                padding: 0.5rem 1rem;
                border-radius: 9999px;
                background-color: rgba(16, 185, 129, 0.1);
                color: var(--accent-color);
                font-weight: 600;
                font-size: 0.875rem;
                border: 1px solid rgba(16, 185, 129, 0.2);
            }
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes pulse {
                0% { filter: drop-shadow(0 0 2px rgba(50, 108, 229, 0.2)); }
                100% { filter: drop-shadow(0 0 15px rgba(16, 185, 129, 0.6)); }
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Kubernetes Project 05</h1>
            <p>Application is running successfully.rolling update</p>
            <div class="status-badge">● Pod Active</div>
        </div>
    </body>
    </html>
  `);
});

// Start server with a clean ASCII loading animation and colored output
const server = app.listen(PORT, () => {
  const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  let i = 0;
  
  // Quick startup animation simulation
  const interval = setInterval(() => {
    process.stdout.write(`\r${pc.cyan(frames[i])} Booting Express cluster...`);
    i = (i + 1) % frames.length;
  }, 80);

  setTimeout(() => {
    clearInterval(interval);
    console.clear();
    console.log(pc.green("✔ Server successfully initialized!"));
    console.log(`\n  ${pc.bold("Local:")}   ${pc.cyan(`http://localhost:${PORT}`)}`);
    console.log(`  ${pc.bold("Env:")}     ${pc.yellow(process.env.NODE_ENV || "development")}\n`);
    console.log(pc.dim("Press Ctrl+C to stop"));
  }, 800);
});

// Graceful shutdown handling for K8s lifecycle management
process.on("SIGTERM", () => {
  console.log(pc.yellow("SIGTERM signal received: closing HTTP server"));
  server.close(() => {
    console.log(pc.red("HTTP server closed"));
  });
});