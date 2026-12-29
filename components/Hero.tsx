"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRightIcon, BookIcon, ColombiaFlagIcon, StudyIcon } from "./icons";
import { profile } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Hero() {
  const { t } = useLanguage();
  const { currentJob, education } = t.hero;

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-28 sm:pb-32 sm:pt-32"
    >
      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16"
      >
        {/* Columna izquierda: información personal */}
        <div className="flex flex-col items-center text-center">
          <motion.div variants={staggerItem} className="relative">
            <img
              src={profile.photo}
              alt={profile.name}
              width={208}
              height={208}
              className="h-52 w-52 rounded-2xl border border-gray-medium bg-bg-secondary object-cover"
            />
            <span className="absolute -bottom-2 -right-2 flex h-10 w-10 overflow-hidden rounded-full ring-2 ring-bg">
              <ColombiaFlagIcon className="h-full w-full" />
            </span>
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="mt-8 text-4xl font-extrabold tracking-tight sm:text-5xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mt-4 text-xl font-semibold text-accent sm:text-2xl"
          >
            {t.hero.role}
          </motion.p>
          <motion.p
            variants={staggerItem}
            className="mt-4 max-w-xl text-base leading-relaxed text-gray-text sm:text-lg"
          >
            {t.hero.summary}
          </motion.p>
        </div>

        {/* Columna derecha: trabajo actual, formación y botones */}
        <div className="flex flex-col gap-4">
          <InfoCard
            tone="job"
            logo="/projects/Logo-LuisaBurgos.png"
            label={
              <>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-green-500" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                {currentJob.label}
                <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold normal-case tracking-normal text-accent">
                  {currentJob.badge}
                </span>
              </>
            }
            title={currentJob.company}
            detail={`${t.experience.current.dates} · ${t.experience.current.location}`}
          />
          {education.map((edu) => (
            <InfoCard
              key={edu.institution}
              tone={edu.kind}
              logo={edu.logo}
              label={
                <>
                  {edu.kind === "courses" ? (
                    <BookIcon className="h-4 w-4" />
                  ) : (
                    <StudyIcon className="h-4 w-4" />
                  )}
                  {edu.label}
                </>
              }
              title={edu.institution}
              detail={edu.detail}
              padded
            />
          ))}

          <motion.div variants={staggerItem} className="mt-4 flex flex-col gap-4 sm:flex-row">
            <a
              href="#experiencia"
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-text-white transition-colors hover:bg-accent-hover"
            >
              {t.hero.ctaExperience}
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contacto"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-text-white/30 px-6 py-3 font-medium text-text-white transition-colors hover:border-text-white hover:bg-text-white/5"
            >
              {t.hero.ctaContact}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// Color propio de cada tarjeta: borde lateral, etiqueta, degradado y brillo al pasar el cursor
const tones = {
  job: {
    card: "border-l-accent from-accent/20 hover:shadow-accent/20",
    label: "text-red-400",
  },
  courses: {
    card: "border-l-lime-500 from-lime-500/10 hover:shadow-lime-500/20",
    label: "text-lime-400",
  },
  degree: {
    card: "border-l-sky-500 from-sky-500/10 hover:shadow-sky-500/20",
    label: "text-sky-400",
  },
};

/** Tarjeta con logo, compartida por el trabajo actual y la formación. */
function InfoCard({
  tone,
  logo,
  label,
  title,
  detail,
  padded = false,
}: {
  tone: keyof typeof tones;
  logo: string;
  label: ReactNode;
  title: string;
  detail: string;
  /** Deja aire alrededor de los logos sin fondo propio. */
  padded?: boolean;
}) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`flex items-center gap-4 rounded-2xl border border-l-4 border-gray-medium bg-bg-secondary bg-gradient-to-r to-transparent to-60% px-5 py-4 transition-shadow duration-300 hover:shadow-lg ${tones[tone].card}`}
    >
      <img
        src={logo}
        alt=""
        width={48}
        height={48}
        className={`h-12 w-12 shrink-0 rounded-xl ${
          padded ? "border border-gray-medium bg-bg object-contain p-2.5" : "object-cover"
        }`}
      />
      <div>
        <p
          className={`flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider ${tones[tone].label}`}
        >
          {label}
        </p>
        <p className="mt-1 font-semibold text-text-white">{title}</p>
        <p className="text-sm text-gray-text">{detail}</p>
      </div>
    </motion.div>
  );
}
