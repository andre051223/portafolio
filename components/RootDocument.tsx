import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import type { Lang } from "@/lib/data";
import { LanguageProvider } from "@/lib/i18n";
// @ts-ignore Next.js admite importar CSS global desde los layouts
import "@/app/globals.css";

// Fuente principal (texto general)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Fuente monoespaciada (tecnologías / snippets)
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/** Documento HTML compartido por la versión en español (/) y en inglés (/en). */
export default function RootDocument({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  return (
    <html lang={lang} className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        {/* reducedMotion="user" hace que Framer Motion respete prefers-reduced-motion */}
        <LanguageProvider initialLang={lang}>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </LanguageProvider>
      </body>
    </html>
  );
}
