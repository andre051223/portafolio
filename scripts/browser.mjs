import { chromium } from "playwright-core";

/** Abre el Chrome ya instalado (en el equipo o en el servidor de GitHub Actions). */
export function openBrowser() {
  return chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? "chrome" });
}
