/**
 * Toma una captura de la portada de cada proyecto (demoUrl) y la guarda en la
 * ruta `image` indicada en lib/data.ts. Solo reescribe la imagen si el sitio
 * cambió de forma visible, para no generar commits innecesarios.
 *
 * Uso: npm run capturas
 */
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { content } from "../lib/data.ts";
import { openBrowser } from "./browser.mjs";

const WIDTH = 1280;
const HEIGHT = 720; // 16:9, la misma proporción de la tarjeta
const MIN_CHANGE = 0.001; // 0,1% de los píxeles

const publicDir = path.join(import.meta.dirname, "..", "public");

const pixels = (input) =>
  sharp(input).resize(WIDTH / 2, HEIGHT / 2, { fit: "fill" }).removeAlpha().greyscale().raw().toBuffer();

async function hasChanged(file, screenshot) {
  if (!existsSync(file)) return true;
  const { width, height } = await sharp(file).metadata();
  if (width !== WIDTH || height !== HEIGHT) return true;
  const [before, after] = await Promise.all([pixels(file), pixels(screenshot)]);
  let different = 0;
  for (let i = 0; i < before.length; i++) {
    if (Math.abs(before[i] - after[i]) > 24) different++;
  }
  return different / before.length > MIN_CHANGE;
}

async function capture(browser, { name, demoUrl, image }) {
  const context = await browser.newContext({
    viewport: { width: 1536, height: 864 },
    colorScheme: "dark", // si el sitio tiene modo oscuro, combina con el portafolio
    reducedMotion: "reduce",
    locale: "es-CO",
  });
  try {
    const page = await context.newPage();
    const response = await page.goto(demoUrl, { waitUntil: "load", timeout: 45_000 });
    if (!response?.ok()) throw new Error(`respondió ${response?.status()}`);
    // Algunos sitios mantienen conexiones abiertas: no se exige que la red quede en silencio
    await page.waitForLoadState("networkidle", { timeout: 8_000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1_500); // animaciones de entrada

    const screenshot = await page.screenshot({ animations: "disabled" });
    const file = path.join(publicDir, image);
    if (!(await hasChanged(file, screenshot))) return console.log(`= ${name}: sin cambios`);
    await sharp(screenshot).resize(WIDTH, HEIGHT).png({ palette: true, quality: 90 }).toFile(file);
    console.log(`✓ ${name}: captura actualizada`);
  } finally {
    await context.close();
  }
}

const projects = content.es.projects.items.filter((p) => p.demoUrl && p.image && !p.confidential);
const browser = await openBrowser();
const results = await Promise.allSettled(projects.map((p) => capture(browser, p)));
await browser.close();

results.forEach((result, i) => {
  if (result.status === "rejected") {
    // Se conserva la imagen anterior y el proceso termina con error para que se note
    console.error(`✗ ${projects[i].name}: ${result.reason.message}`);
    process.exitCode = 1;
  }
});
