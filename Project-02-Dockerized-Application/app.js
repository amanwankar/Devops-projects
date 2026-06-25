const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Project-02-Dockerized-Application</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    background: linear-gradient(-45deg, #1e3c72, #2a5298, #0db7ed, #1e3c72);
                    background-size: 400% 400%;
                    animation: gradientShift 12s ease infinite;
                }

                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }

                .card {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 16px;
                    padding: 50px 70px;
                    text-align: center;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);

                    opacity: 0;
                    animation: fadeInUp 1s ease forwards, float 4s ease-in-out infinite 1s;
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }

                h1 {
                    color: #ffffff;
                    font-size: 2.2rem;
                    margin-bottom: 10px;
                    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
                }

                .whale {
                    display: inline-block;
                    animation: bob 2.5s ease-in-out infinite;
                }

                @keyframes bob {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(8deg); }
                }

                p {
                    color: #d0d8f0;
                    font-size: 1rem;
                    letter-spacing: 0.5px;
                }

                .badge {
                    display: inline-block;
                    margin-top: 20px;
                    padding: 6px 16px;
                    background: #0db7ed;
                    color: white;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    animation: pulse 2s ease-in-out infinite;
                }

                @keyframes pulse {
                    0%, 100% {
                        box-shadow: 0 0 0 0 rgba(13, 183, 237, 0.6);
                    }
                    50% {
                        box-shadow: 0 0 0 8px rgba(13, 183, 237, 0);
                    }
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1><span class="whale">🐳</span> Project-02-Dockerized-Application</h1>
                <p>Built with care by Aman Wankar</p>
                <span class="badge">Running on Port 3000</span>
            </div>
        </body>
        </html>
    `);
});

app.listen(3000, () => {
    console.log("Server running on port 3000 🚀");
});