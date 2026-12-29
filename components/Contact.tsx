"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Section, { SectionTitle } from "./Section";
import { social } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { EmailIcon, GithubIcon, LinkedinIcon } from "./icons";
import { fadeInUp } from "@/lib/animations";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <Section id="contacto">
      <SectionTitle subtitle={t.contact.subtitle}>{t.contact.title}</SectionTitle>

      <motion.div variants={fadeInUp} className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SocialLink
          href={`mailto:${social.email}`}
          label="Email"
          detail={social.email}
          icon={<EmailIcon className="h-5 w-5" />}
        />
        <SocialLink
          href={social.linkedin}
          label="LinkedIn"
          detail="diego-andrés-lopez"
          icon={<LinkedinIcon className="h-5 w-5" />}
        />
        <SocialLink
          href={social.github}
          label="GitHub"
          detail="andre051223"
          icon={<GithubIcon className="h-5 w-5" />}
        />
      </motion.div>
    </Section>
  );
}

function SocialLink({
  href,
  label,
  detail,
  icon,
}: {
  href: string;
  label: string;
  detail: string;
  icon: ReactNode;
}) {
  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 rounded-xl border border-gray-medium bg-bg-secondary p-4 transition-colors hover:border-accent"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-medium text-text-white">{label}</span>
        <span className="break-words text-sm text-gray-text">{detail}</span>
      </span>
    </a>
  );
}
