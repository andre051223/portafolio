import type { Metadata } from "next";
import { content, languagePath, profile, type Lang } from "./data";

// En Vercel, esta variable trae el dominio de producción más corto del proyecto,
// así que al cambiar el dominio no hay que tocar el código.
const SITE_URL = `https://${
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "portafolio-diegolopez-beta.vercel.app"
}`;

/** Metadatos SEO y de vista previa en redes para cada idioma. */
export function buildMetadata(lang: Lang): Metadata {
  const { title, description, keywords, ogAlt } = content[lang].seo;
  // Se genera con `npm run imagenes-sociales`
  const image = { url: "/og.png", width: 1200, height: 630, alt: ogAlt };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    authors: [{ name: profile.name }],
    alternates: {
      canonical: languagePath[lang],
      languages: { ...languagePath, "x-default": languagePath.es },
    },
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_CO" : "en_US",
      url: languagePath[lang],
      title,
      description,
      siteName: profile.name,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
