"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { content, languagePath, type Lang, type SiteContent } from "./data";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Contenido del sitio en el idioma activo. */
  t: SiteContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "portfolio-lang";

/** Cambia la URL (/ o /en) sin recargar, conservando la sección actual. */
function syncUrl(lang: Lang) {
  const { search, hash } = window.location;
  window.history.replaceState(null, "", `${languagePath[lang]}${search}${hash}`);
}

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // En la dirección principal se respeta el inglés si el visitante ya lo eligió.
  // En /en manda la URL: quien comparte ese enlace quiere mostrar la versión en inglés.
  useEffect(() => {
    if (initialLang === "es" && window.localStorage.getItem(STORAGE_KEY) === "en") {
      setLangState("en");
      syncUrl("en");
    }
  }, [initialLang]);

  // Actualiza el idioma y el título del documento
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content[lang].seo.title;
  }, [lang]);

  // Persiste solo cuando el usuario cambia el idioma; escribir en un efecto
  // sobrescribía el valor guardado con el inicial ("es") antes de restaurarlo.
  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    syncUrl(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: content[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage debe usarse dentro de <LanguageProvider>");
  }
  return ctx;
}
