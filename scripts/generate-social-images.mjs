/**
 * Genera la vista previa para redes (public/og.png) y los íconos
 * del sitio a partir de lib/data.ts, la foto de perfil y el logo del navbar.
 * Ejecutar de nuevo si cambian la foto, el nombre o el rol.
 *
 * Uso: npm run imagenes-sociales
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { content, profile } from "../lib/data.ts";
import { openBrowser } from "./browser.mjs";

const root = path.join(import.meta.dirname, "..");
const photo = readFileSync(path.join(root, "public", profile.photo)).toString("base64");

const base = `
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;800&display=block" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; }
    body { background: #0a0a0a; color: #f9fafb; font-family: Inter; }
    i { color: #dc2626; font-style: normal; }
  </style>`;

// El rol se escribe igual en español y en inglés: una sola imagen sirve para ambos
const { role, currentJob } = content.es.hero;
const preview = `${base}
  <style>
    body { width: 1200px; height: 630px; display: flex; align-items: center; justify-content: center; gap: 60px;
      background: radial-gradient(circle at 25% 50%, #dc262640, transparent 55%), #0a0a0a; }
    img { width: 380px; height: 470px; object-fit: cover; border-radius: 32px; border: 2px solid #1f1f1f; }
    h1 { font-size: 92px; font-weight: 800; letter-spacing: -4px; line-height: 1; white-space: nowrap; }
    hr { width: 110px; height: 8px; border: 0; border-radius: 4px; background: #dc2626; margin: 34px 0; }
    p { font-size: 42px; font-weight: 600; line-height: 1.25; }
    small { display: block; margin-top: 22px; font-size: 32px; font-weight: 500; color: #9ca3af; }
  </style>
  <img src="data:image/png;base64,${photo}">
  <div><h1>${profile.name}<i>.</i></h1><hr><p>${role.replace(" & ", "<br>& ")}</p><small>@ ${currentJob.company}</small></div>`;

// Isologo: iniciales con el punto rojo del navbar
const initials = profile.name.split(" ").map((word) => word[0]).join("");
const icon = (size) => `${base}
  <style>
    body { width: ${size}px; height: ${size}px; display: grid; place-items: center; font-weight: 800;
      font-size: ${size * 0.56}px; letter-spacing: -0.06em; }
  </style><div>${initials}<i>.</i></div>`;

const images = [
  { file: "public/og.png", html: preview, width: 1200, height: 630 },
  { file: "app/icon.png", html: icon(192), width: 192, height: 192 },
  { file: "app/apple-icon.png", html: icon(180), width: 180, height: 180 },
];

const browser = await openBrowser();
await Promise.all(
  images.map(async ({ file, html, width, height }) => {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.setContent(`<!doctype html>${html}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(root, file) });
    console.log(`✓ ${file}`);
  }),
);
await browser.close();
