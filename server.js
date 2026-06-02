const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Woorkly</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Sora', sans-serif;
          background: #f0f4f8;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
        }
        .card {
          background: white;
          border-radius: 16px;
          padding: 48px;
          max-width: 600px;
          width: 90%;
          box-shadow: 0 4px 24px rgba(0,0,0,0.08);
          text-align: center;
        }
        h1 { color: #1A56A0; font-size: 2.5rem; margin-bottom: 8px; }
        .subtitle { color: #666; font-size: 1.1rem; margin-bottom: 32px; }
        .description { color: #444; line-height: 1.7; margin-bottom: 32px; }
        .techs { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
        .tech {
          background: #e8f0fb;
          color: #1A56A0;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
        }
        .footer { margin-top: 32px; color: #999; font-size: 0.85rem; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Woorkly</h1>
        <p class="subtitle">Plateforme de réservation d'espaces de coworking</p>
        <p class="description">
          Woorkly permet aux professionnels de réserver facilement des salles 
          de coworking en ligne. Gestion des réservations, tableau de bord 
          administrateur et interface utilisateur moderne.
        </p>
        <div class="techs">
          <span class="tech">React</span>
          <span class="tech">Node.js</span>
          <span class="tech">Express</span>
          <span class="tech">MySQL</span>
          <span class="tech">JWT</span>
          <span class="tech">Docker</span>
        </div>
        <p class="footer">Projet DWWM — Haris Hadad</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log("Woorkly tourne sur le port 3000");
});
