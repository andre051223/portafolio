"use client";

import { motion } from "framer-motion";
import Section, { SectionTitle } from "./Section";
import { useLanguage } from "@/lib/i18n";
import { staggerContainer, staggerItem } from "@/lib/animations";
import CurrentJobCard from "./CurrentJobCard";
import { DocumentIcon, YoutubeIcon } from "./icons";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experiencia">
      <SectionTitle>{t.experience.title}</SectionTitle>

      <CurrentJobCard job={t.experience.current} />

      <div className="mt-16 space-y-16">
        {t.experience.categories.map((category) => (
          <motion.div
            key={category.title}
            variants={staggerContainer(0.15)}
            className="relative"
          >
            {/* Título de la categoría */}
            <motion.h3
              variants={staggerItem}
              className="mb-8 font-mono text-sm uppercase tracking-wider text-accent"
            >
              {category.title}
            </motion.h3>

            <div className="relative">
              {/* Línea vertical del timeline */}
              <div className="absolute left-2 top-2 h-full w-px bg-gray-medium md:left-2.5" />

              <ul className="space-y-10">
                {category.items.map((item) => (
                  <motion.li
                    key={`${item.company}-${item.dates}`}
                    variants={staggerItem}
                    className="relative pl-10 md:pl-12"
                  >
                    {/* Punto rojo del timeline */}
                    <span className="absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-bg">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </span>

                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h4 className="text-lg font-semibold">
                        {item.role}{" "}
                        <span className="text-accent">@ {item.company}</span>
                      </h4>
                      <span className="font-mono text-xs text-gray-text">
                        {item.dates}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-2 text-sm leading-relaxed text-gray-text"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {(item.link || item.documents) && (
                      <div className="mt-4 flex flex-wrap gap-3">
                        {item.link && (
                          <a
                            href={item.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-text-white transition-colors hover:bg-accent-hover"
                          >
                            <YoutubeIcon className="h-4 w-4" />
                            {item.link.label}
                          </a>
                        )}

                        {/* Documentos de respaldo (certificados, cartas, diplomas) */}
                        {item.documents?.map((doc) => (
                          <a
                            key={doc.url}
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-accent px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-text-white"
                          >
                            <DocumentIcon className="h-4 w-4" />
                            {doc.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
