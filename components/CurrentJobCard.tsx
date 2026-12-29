"use client";

import type { ComponentType, SVGProps } from "react";
import { motion } from "framer-motion";
import { luisaBurgosProfiles, type CurrentJob, type SocialNetwork } from "@/lib/data";
import { staggerItem } from "@/lib/animations";
import { FacebookLogo, InstagramLogo, LinkedinLogo, TiktokLogo } from "./icons";

const networkIcons: Record<SocialNetwork, ComponentType<SVGProps<SVGSVGElement>>> = {
  tiktok: TiktokLogo,
  linkedin: LinkedinLogo,
  facebook: FacebookLogo,
  instagram: InstagramLogo,
};

/** Muestra en negrita los fragmentos escritos entre ** en lib/data.ts. */
function Highlighted({ text }: { text: string }) {
  return (
    <span>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-text-white">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </span>
  );
}

/** Tarjeta destacada del empleo actual, encima del resto de la experiencia. */
export default function CurrentJobCard({ job }: { job: CurrentJob }) {
  return (
    <motion.article
      variants={staggerItem}
      className="rounded-2xl border border-accent/50 bg-bg-secondary p-6 md:p-8"
    >
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <img
          src="/projects/Logo-LuisaBurgos.png"
          alt=""
          width={64}
          height={64}
          className="h-16 w-16 shrink-0 rounded-xl object-cover"
        />
        <div className="flex-1">
          <h3 className="text-xl font-bold sm:text-2xl">{job.role}</h3>
          <p className="mt-1 font-semibold text-accent">@ {job.company}</p>
          <p className="mt-1 font-mono text-xs text-gray-text">
            {job.dates} · {job.location}
          </p>
        </div>
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-gray-medium bg-bg px-3 py-1 text-xs text-text-white">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          {job.label}
        </span>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_3fr]">
        {job.sections.map((section) => (
          <section key={section.title}>
            <h4 className="font-semibold text-text-white">{section.title}</h4>
            <ul className="mt-3 space-y-3">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex gap-2 text-sm leading-relaxed text-gray-text"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <Highlighted text={bullet} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-8 border-t border-gray-medium pt-6 text-center">
        <p className="text-sm text-gray-text">{job.profilesLabel}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-3">
          {luisaBurgosProfiles.map(({ network, label, url }) => {
            const Icon = networkIcons[network];
            return (
              <li key={network}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-accent px-4 py-2 text-sm font-medium text-text-white transition-colors hover:bg-accent"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.article>
  );
}
