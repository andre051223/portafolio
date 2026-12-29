/**
 * Datos del portafolio centralizados, organizados por idioma (es / en).
 * Edita aquí enlaces, proyectos, experiencia, textos de UI, etc.
 */

export type Lang = "es" | "en";

// ---- Dirección de cada idioma ----
export const languagePath: Record<Lang, string> = { es: "/", en: "/en" };

// ---- Enlaces sociales / contacto (independientes del idioma) ----
export const social = {
  linkedin: "https://www.linkedin.com/in/diego-andr%C3%A9s-lopez/",
  github: "https://github.com/andre051223",
  email: "diegolopez.tech@gmail.com",
};

// ---- Perfil (independiente del idioma) ----
export const profile = {
  name: "Diego López",
  photo: "/profile.png",
};

// ---- Perfiles de la marca Luisa Burgos (independientes del idioma) ----
export type SocialNetwork = "tiktok" | "linkedin" | "facebook" | "instagram";
export const luisaBurgosProfiles: {
  network: SocialNetwork;
  label: string;
  url: string;
}[] = [
  { network: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@luisaburgosll" },
  { network: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/luisa-burgos/" },
  {
    network: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/people/Luisa-Burgos/61577839785434/",
  },
  { network: "instagram", label: "Instagram", url: "https://www.instagram.com/luisaburgosll/" },
];

// ---- Tipos ----
export interface Skill {
  name: string;
  slug: string | null; // slug de Simple Icons (https://simpleicons.org). null => ícono genérico.
}
export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Project {
  name: string;
  description: string;
  stack: string[];
  demoUrl?: string;
  // Ruta de la captura en /public. Se genera sola a partir de demoUrl
  // (npm run capturas o la acción "Actualizar capturas de proyectos" de GitHub).
  image?: string;
  confidential?: boolean; // muestra etiqueta "Proyecto confidencial" y oculta links
}

export interface ExperienceItem {
  company: string;
  role: string;
  dates: string;
  bullets: string[];
  link?: { label: string; url: string };
  documents?: { label: string; url: string }[];
}
export interface ExperienceCategory {
  title: string;
  items: ExperienceItem[];
}

/** Empleo actual: se muestra en una tarjeta destacada. Las cifras entre ** van en negrita. */
export interface CurrentJob {
  label: string;
  role: string;
  company: string;
  dates: string;
  location: string;
  sections: { title: string; bullets: string[] }[];
  profilesLabel: string;
}

export interface Recommendation {
  // Un arreglo agrupa varias recomendaciones del mismo autor en una sola tarjeta
  quote: string | string[];
  author: string;
  role: string;
}
export interface RecommendationGroup {
  title: string;
  items: Recommendation[];
}

export interface SiteContent {
  seo: { title: string; description: string; keywords: string[]; ogAlt: string };
  nav: {
    links: { label: string; href: string }[];
    downloadCv: string;
    cvUrl: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    role: string;
    summary: string;
    education: {
      kind: "courses" | "degree"; // define el color y el ícono de la tarjeta
      label: string;
      institution: string;
      detail: string;
      logo: string;
    }[];
    currentJob: { label: string; badge: string; company: string };
    ctaExperience: string;
    ctaContact: string;
  };
  skills: {
    title: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  projects: {
    title: string;
    subtitle: string;
    confidentialLabel: string;
    linkLabel: string;
    items: Project[];
  };
  experience: {
    title: string;
    current: CurrentJob;
    categories: ExperienceCategory[];
  };
  recommendations: {
    title: string;
    groups: RecommendationGroup[];
  };
  contact: {
    title: string;
    subtitle: string;
  };
  footer: {
    madeWith: string;
  };
}

// ============================================================
// Contenido en ESPAÑOL
// ============================================================
const es: SiteContent = {
  seo: {
    title: "Diego López | Appointment Setter & Social Media Manager",
    description:
      "Appointment Setter y Social Media Manager de la marca Luisa Burgos: contenido para redes sociales, prospección de clientes y marketing digital con Inteligencia Artificial.",
    keywords: [
      "Diego López",
      "Appointment Setter",
      "Social Media Manager",
      "Marketing Digital",
      "Inteligencia Artificial",
      "Prospección de clientes",
      "Luisa Burgos",
      "Colombia",
    ],
    ogAlt: "Diego López, Appointment Setter & Social Media Manager",
  },
  nav: {
    links: [
      { label: "Habilidades", href: "#stack" },
      { label: "Experiencia", href: "#experiencia" },
      { label: "Proyectos", href: "#proyectos" },
      { label: "Recomendaciones", href: "#recomendaciones" },
      { label: "Contacto", href: "#contacto" },
    ],
    downloadCv: "Descargar CV",
    cvUrl: "/cv-es.pdf",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  hero: {
    role: "Appointment Setter & Social Media Manager",
    summary:
      "Planifico contenido para TikTok, LinkedIn, Facebook e Instagram e identifico clientes potenciales entre las personas que interactúan con él.",
    education: [
      {
        kind: "courses",
        label: "Formación continua",
        institution: "Platzi",
        detail: "Marketing Digital e Inteligencia Artificial",
        logo: "/logos/platzi.svg",
      },
      {
        kind: "degree",
        label: "Pregrado",
        institution: "Fundación Universitaria del Área Andina",
        detail: "9° semestre de Ingeniería de Sistemas",
        logo: "/logos/areandina.webp",
      },
    ],
    currentJob: {
      label: "Trabajo actual",
      badge: "Freelancer",
      company: "Luisa Burgos",
    },
    ctaExperience: "Ver experiencia",
    ctaContact: "Contactarme",
  },
  skills: {
    title: "Habilidades",
    subtitle: "Herramientas con las que trabajo en marketing, automatización y desarrollo web.",
    categories: [
      {
        title: "Setting & Redes Sociales",
        skills: [
          { name: "Metricool", slug: "metricool" },
          { name: "Manychat", slug: "manychat" },
          { name: "Claude Duet", slug: "claude" },
        ],
      },
      {
        title: "Inteligencia Artificial",
        skills: [
          { name: "API de Anthropic", slug: "anthropic" },
          { name: "API de OpenAI", slug: "openai" },
          { name: "Prompt Engineering", slug: null },
          { name: "Make", slug: "make" },
          { name: "n8n", slug: "n8n" },
        ],
      },
      {
        title: "Desarrollo de Software",
        skills: [
          { name: "HTML5", slug: "html5" },
          { name: "CSS3", slug: "css" },
          { name: "JavaScript", slug: "javascript" },
          { name: "Next.js", slug: "nextdotjs" },
          { name: "Tailwind CSS", slug: "tailwindcss" },
          { name: "Git", slug: "git" },
          { name: "GitHub", slug: "github" },
          { name: "Vercel", slug: "vercel" },
          { name: "Supabase", slug: "supabase" },
        ],
      },
    ],
  },
  projects: {
    title: "Proyectos",
    subtitle: "Sitios y plataformas que he desarrollado y que complementan mi perfil de marketing.",
    confidentialLabel: "Confidencial",
    linkLabel: "Enlace",
    items: [
      {
        name: "Studyhub",
        description:
          "Plataforma web que centraliza notas, temporizador de estudio y gestor de tareas. Arquitectura MVC con API REST.",
        stack: ["Next.js", "Tailwind CSS", "Supabase"],
        image: "/projects/studyhub.png",
        demoUrl: "https://my-studyhub.vercel.app",
      },
      {
        name: "Dotaciones Sariss",
        description:
          'Landing Page corporativa para la empresa "Dotaciones Sariss" enfocada en dotación empresarial para pequeñas y medianas empresas.',
        stack: ["Next.js 14", "Tailwind CSS", "Vercel"],
        image: "/projects/dotaciones-sariss.png",
        demoUrl: "https://dotaciones-sariss.vercel.app/",
      },
      {
        name: "EA Network Latam",
        description:
          "Landing page corporativa para la asociación Executive Assistants Network Latam enfocada en dar a conocer esta comunidad de asistentes ejecutivos.",
        stack: ["Next.js", "Tailwind CSS", "Vercel"],
        image: "/projects/ea-network-latam.png",
        demoUrl: "https://ea-network-latam.vercel.app/",
      },
    ],
  },
  experience: {
    title: "Experiencia Laboral",
    current: {
      label: "Trabajo actual",
      role: "Appointment Setter & Social Media Manager",
      company: "Luisa Burgos | Marca Personal",
      dates: "Sep 2026 – Actualidad",
      location: "En remoto",
      sections: [
        {
          title: "Responsabilidades",
          bullets: [
            "Planifico la publicación de contenido de las cuatro redes de Luisa Burgos (TikTok, LinkedIn, Facebook e Instagram) y adapto cada pieza al lenguaje de cada plataforma, abarcando reels, videos verticales, infografías y carruseles.",
            "Implemento estrategias de Setteo (Setting) que permiten identificar clientes potenciales entre las personas que interactúan con el contenido de Luisa a través de LinkedIn, Facebook, Instagram y TikTok. Posteriormente, identifico qué necesita cada prospecto y lo oriento hacia la opción que mejor se ajusta a su caso.",
          ],
        },
        {
          title: "Logros obtenidos en 2026",
          bullets: [
            "La comunidad de Luisa Burgos creció un **58%**, pasando de **44.900 a 71.000 seguidores** entre las cuatro redes (TikTok, LinkedIn, Facebook e Instagram).",
            "Reconstruí la página de LinkedIn de Luisa Burgos optimizando cada sección de su perfil e incrementando la frecuencia de publicaciones al pasar de 2 a 6 semanales, lo que llevó la cuenta de **53 a 1.000 seguidores** y representa un incremento del **600%** en impresiones a sus publicaciones.",
            "Reactivé el perfil de Facebook al cuadruplicar la frecuencia de publicaciones semanales, lo que llevó la página de **285 a 8.600 seguidores** y multiplicó **por nueve** las visualizaciones por publicación.",
            "Reactivé el perfil de TikTok mediante la implementación de un esquema de publicación diario, lo que llevó la cuenta de **3.900 a 5.600 seguidores** y representa un crecimiento del **44%**.",
          ],
        },
      ],
      profilesLabel: "Conoce el contenido que planifico en cada red de Luisa Burgos:",
    },
    categories: [
      {
        title: "Marketing Digital & Inteligencia Artificial",
        items: [
          {
            company: "Amaevolucionar",
            role: "AI Automation Specialist | Proyecto Freelance",
            dates: "Mar 2025 – Jul 2025",
            bullets: [
              "Apoyé a la fundadora de la empresa (Tania Pineda Lopetegui) en la planificación de posts en redes sociales e implementación de agentes y GPTs personalizados utilizando ChatGPT como LLM.",

              "Edité los videos del canal de YouTube de Tania utilizando Adobe Premiere Pro como software de edición.",
            ],
            link: {
              label: "Ver canal de YouTube",
              url: "https://www.youtube.com/@taniapinedalopetegui",
            },
          },
        ],
      },
      {
        title: "Ventas",
        items: [
          {
            company: "Platzi",
            role: "Sales Specialist | Temporal",
            dates: "Nov 2024 – Ene 2025",
            bullets: [
              "Brindé asesoría personalizada a potenciales clientes durante las campañas de Black Friday y Temporada Navideña, resolviendo dudas técnicas sobre la plataforma y cerrando procesos de suscripción.",
              "Desarrollé habilidades de negociación y comunicación asertiva para conectar las necesidades de aprendizaje de los usuarios con la oferta educativa de Platzi.",
              "Contribuí activamente al cumplimiento de las metas comerciales de la temporada mediante una gestión eficiente de leads y links de pago.",
            ],
          },
        ],
      },
      {
        title: "Desarrollo Web",
        items: [
          {
            company: "Perfila.ai",
            role: "Desarrollador Web & Prompt Engineer | Proyecto Freelance",
            dates: "Mar 2026 – Jul 2026",
            bullets: [
              "Participé en el desarrollo de una plataforma de orientación vocacional dirigida al mercado laboral latinoamericano.",
              "Configuré un agente conversacional multi-bloque impulsado con la API de Anthropic y con calibración cultural para cada país de LATAM.",
            ],
            documents: [
              { label: "Ver certificado laboral", url: "/docs/certificado-perfila.pdf" },
            ],
          },
        ],
      },
      {
        title: "Auditoría de Contenido Educativo",
        items: [
          {
            company: "Perfila.ai",
            role: "Auditor de Contenido Educativo | Proyecto Freelance",
            dates: "Abr 2025 – Jul 2025",
            bullets: [
              "Revisé todo el contenido educativo de la plataforma Perfila.ai para proporcionar feedback cuantitativo y cualitativo a la cofundadora de la Startup (Michelle Engelmann), con el objetivo de mejorar la calidad del contenido antes de su lanzamiento al público.",
            ],
            documents: [
              { label: "Ver certificado laboral", url: "/docs/certificado-perfila.pdf" },
            ],
          },
          {
            company: "Platzi",
            role: "Quality Control Associate",
            dates: "Nov 2023 – Nov 2024",
            bullets: [
              "Participé en el programa de Associates de Platzi, en el cual, me encargué del control de calidad de más de 100 cursos de la plataforma, entre los cuales, se pueden destacar los cursos de programación, inteligencia artificial, marketing digital, inglés y habilidades blandas.",
            ],
            documents: [
              { label: "Ver carta de recomendación", url: "/docs/carta-recomendacion-platzi.pdf" },
              { label: "Ver diploma", url: "/docs/diploma-platzi.pdf" },
            ],
          },
        ],
      },
    ],
  },
  recommendations: {
    title: "Recomendaciones",
    groups: [
      {
        title: "Mi líder actual",
        items: [
          {
            quote:
              "Trabajar con Diego como Appointment Setter y Social Media Manager de mi marca es una experiencia muy positiva. Es disciplinado, organizado y responsable, lo que más valoro es su interés por aprender y buscar cómo hacer cada vez mejor su trabajo.\n\nDiego gestiona los mensajes de mis clientes con empatía y cercanía, cuidando el tono de mi marca y siguiendo los parámetros que hemos definido. Para mí es muy importante que cada persona se sienta escuchada, y él ha sabido llevar ese trato a las conversaciones.\n\nAdemás, ha tomado la iniciativa de buscar cómo mejorar nuestros procesos con Inteligencia Artificial y sigue capacitándose para aportar nuevas ideas. Se siente que se \"pone la camiseta\": se involucra, cuida los detalles y trata la marca como si fuera propia.\n\nLo recomiendo por su compromiso, su calidad humana y su disposición para seguir creciendo junto al equipo.",
            author: "Luisa Burgos",
            role: "Fundadora · Marca Luisa Burgos",
          },
        ],
      },
      {
        title: "Otras recomendaciones",
        items: [
          {
            quote: [
              "Trabajé con Diego durante el desarrollo del MVP de un instrumento de orientación vocacional de Perfila, él fue una pieza clave para que el proyecto sea funcional.\n\nCuando no sabía cómo resolver algo técnico, investigaba y buscaba la manera de hacerlo. Destaco su buena actitud, disposición y ética en el trabajo.",
              "Diego formó parte del equipo revisor de Perfila durante 3 meses, y su desempeño fue excepcional. Destaca por su orientación al detalle, su compromiso y su capacidad para entregar siempre más de lo que se le solicita. Estas cualidades lo convierten en un colaborador clave y una pieza fundamental en cualquier equipo. Lo recomiendo ampliamente para proyectos que requieran precisión, dedicación y trabajo en equipo.",
            ],
            author: "Michelle Engelmann",
            role: "COO · Perfila.ai",
          },
          {
            quote:
              "Tuve el privilegio de trabajar con Diego durante un período clave en mi empresa, y sinceramente, su aporte fue invaluable. Desde el primer día demostró un nivel de compromiso que pocas veces se ve: siempre dispuesto, rápido, con un alto estándar de calidad y una actitud proactiva que marcó la diferencia.\n\nNo solo es un programador talentoso, con una capacidad técnica excepcional y un enfoque orientado a soluciones, sino que también es una persona que se pone la camiseta por el equipo y el proyecto. Su disposición constante a aprender, adaptarse y aportar más allá de lo esperado lo convirtió en un pilar fundamental para nosotros.\n\nRecomiendo a Diego sin ninguna duda a cualquier empresa que esté buscando un profesional disciplinado, inteligente, autónomo y con una mentalidad de mejora continua. Si tienes la oportunidad de sumarlo a tu equipo, no lo dudes. Será un gran acierto.",
            author: "Tania Pineda Lopetegui",
            role: "CEO · Amaevolucionar",
          },
          {
            quote:
              "Diego es un profesional muy comprometido con su rol. Trabajé con él por un año y se destacó por su atención al detalle y compromiso con la calidad de los proyectos asignados. Diego es muy resolutivo, siempre dispuesto a aprender sobre múltiples temas, y además, se mantiene actualizado en las últimas tendencias en tecnología. Sin duda será capaz de adaptarse rápidamente a cualquier equipo de trabajo y ejecutar proyectos eficientemente.",
            author: "Ayesha Morales",
            role: "Ex-Course Director · Platzi",
          },
          {
            quote:
              "Tuve el privilegio de trabajar con Diego durante su tiempo como Asociado en Platzi, de noviembre de 2023 a noviembre de 2024. A lo largo del año, Diego demostró no solo un desempeño excepcional como Asociado de Control de Calidad, sino también un notable crecimiento personal y profesional.\n\nDiego revisó más de 100 cursos con meticulosidad, brindando constantemente comentarios valiosos que mejoraron la calidad de nuestro contenido. Lo que realmente destacó fue su capacidad de adaptación y mejora, afrontando desafíos y perfeccionando continuamente sus habilidades. Su atención al detalle, actitud proactiva y apertura a la retroalimentación lo convirtieron en un miembro invaluable de nuestro equipo.\n\nDurante este año, el crecimiento de Diego se hizo evidente en su creciente confianza, eficiencia y profundidad de análisis. No me cabe duda de que su dedicación y experiencia en constante evolución lo convertirán en un gran aporte para cualquier organización.",
            author: "Sura Cedeño",
            role: "Ex-Associate Coordinator · Platzi",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Trabajemos juntos",
    subtitle:
      "Estoy disponible para proyectos freelance y oportunidades de empleo remoto. Escríbeme.",
  },
  footer: {
    madeWith: "Hecho con Next.js & Tailwind CSS.",
  },
};

// ============================================================
// Contenido en INGLÉS (traducción contextual, no literal)
// ============================================================
const en: SiteContent = {
  seo: {
    title: "Diego López | Appointment Setter & Social Media Manager",
    description:
      "Appointment Setter and Social Media Manager for the Luisa Burgos brand: social media content, client prospecting, and digital marketing with Artificial Intelligence.",
    keywords: [
      "Diego López",
      "Appointment Setter",
      "Social Media Manager",
      "Digital Marketing",
      "Artificial Intelligence",
      "Client prospecting",
      "Luisa Burgos",
      "Colombia",
    ],
    ogAlt: "Diego López, Appointment Setter & Social Media Manager",
  },
  nav: {
    links: [
      { label: "Skills", href: "#stack" },
      { label: "Experience", href: "#experiencia" },
      { label: "Projects", href: "#proyectos" },
      { label: "Recommendations", href: "#recomendaciones" },
      { label: "Contact", href: "#contacto" },
    ],
    downloadCv: "Download Resume",
    cvUrl: "/cv-en.pdf",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    role: "Appointment Setter & Social Media Manager",
    summary:
      "I plan content for TikTok, LinkedIn, Facebook, and Instagram, and identify potential clients among the people who engage with it.",
    education: [
      {
        kind: "courses",
        label: "Continuing education",
        institution: "Platzi",
        detail: "Digital Marketing and Artificial Intelligence",
        logo: "/logos/platzi.svg",
      },
      {
        kind: "degree",
        label: "Undergraduate degree",
        institution: "Fundación Universitaria del Área Andina",
        detail: "Systems Engineering, 9th semester",
        logo: "/logos/areandina.webp",
      },
    ],
    currentJob: {
      label: "Current role",
      badge: "Freelancer",
      company: "Luisa Burgos",
    },
    ctaExperience: "View experience",
    ctaContact: "Get in touch",
  },
  skills: {
    title: "Skills",
    subtitle: "Tools I use for marketing, automation, and web development.",
    categories: [
      {
        title: "Setting & Social Media",
        skills: [
          { name: "Metricool", slug: "metricool" },
          { name: "Manychat", slug: "manychat" },
          { name: "Claude Duet", slug: "claude" },
        ],
      },
      {
        title: "Artificial Intelligence",
        skills: [
          { name: "Anthropic API", slug: "anthropic" },
          { name: "OpenAI API", slug: "openai" },
          { name: "Prompt Engineering", slug: null },
          { name: "Make", slug: "make" },
          { name: "n8n", slug: "n8n" },
        ],
      },
      {
        title: "Software Development",
        skills: [
          { name: "HTML5", slug: "html5" },
          { name: "CSS3", slug: "css" },
          { name: "JavaScript", slug: "javascript" },
          { name: "Next.js", slug: "nextdotjs" },
          { name: "Tailwind CSS", slug: "tailwindcss" },
          { name: "Git", slug: "git" },
          { name: "GitHub", slug: "github" },
          { name: "Vercel", slug: "vercel" },
          { name: "Supabase", slug: "supabase" },
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    subtitle: "Sites and platforms I've built that complement my marketing profile.",
    confidentialLabel: "Confidential",
    linkLabel: "Live site",
    items: [
      {
        name: "Studyhub",
        description:
          "Web platform that brings together notes, a study timer, and a task manager in one place. MVC architecture with a REST API.",
        stack: ["Next.js", "Tailwind CSS", "Supabase"],
        image: "/projects/studyhub.png",
        demoUrl: "https://my-studyhub.vercel.app",
      },
      {
        name: "Dotaciones Sariss",
        description:
          "Corporate landing page for Dotaciones Sariss, a company that provides workwear and workplace supplies for small and mid-sized businesses.",
        stack: ["Next.js 14", "Tailwind CSS", "Vercel"],
        image: "/projects/dotaciones-sariss.png",
        demoUrl: "https://dotaciones-sariss.vercel.app/",
      },
      {
        name: "EA Network Latam",
        description:
          "Corporate landing page for the Executive Assistants Network Latam, built to raise awareness of this community of executive assistants.",
        stack: ["Next.js", "Tailwind CSS", "Vercel"],
        image: "/projects/ea-network-latam.png",
        demoUrl: "https://ea-network-latam.vercel.app/",
      },
    ],
  },
  experience: {
    title: "Work Experience",
    current: {
      label: "Current role",
      role: "Appointment Setter & Social Media Manager",
      company: "Luisa Burgos | Personal Brand",
      dates: "Sep 2026 – Present",
      location: "Remote",
      sections: [
        {
          title: "Responsibilities",
          bullets: [
            "I plan content publishing across Luisa Burgos' four social networks (TikTok, LinkedIn, Facebook, and Instagram) and adapt each piece to the language of each platform, covering reels, vertical videos, infographics, and carousels.",
            "I implement appointment setting strategies that identify potential clients among the people who engage with Luisa's content on LinkedIn, Facebook, Instagram, and TikTok. I then find out what each prospect needs and guide them toward the option that best fits their case.",
          ],
        },
        {
          title: "Achievements in 2026",
          bullets: [
            "Luisa Burgos' community grew by **58%**, from **44,900 to 71,000 followers** across the four networks (TikTok, LinkedIn, Facebook, and Instagram).",
            "I rebuilt Luisa Burgos' LinkedIn page, optimizing every section of her profile and raising the posting frequency from 2 to 6 posts per week, which took the account from **53 to 1,000 followers** and represents a **600%** increase in post impressions.",
            "I reactivated the Facebook profile by quadrupling the number of weekly posts, which took the page from **285 to 8,600 followers** and multiplied views per post **by nine**.",
            "I reactivated the TikTok profile with a daily posting schedule, which took the account from **3,900 to 5,600 followers**, a growth of **44%**.",
          ],
        },
      ],
      profilesLabel: "See the content I plan for each of Luisa Burgos' networks:",
    },
    categories: [
      {
        title: "Digital Marketing & Artificial Intelligence",
        items: [
          {
            company: "Amaevolucionar",
            role: "AI Automation Specialist | Freelance Project",
            dates: "Mar 2025 – Jul 2025",
            bullets: [
              "Supported the company's founder (Tania Pineda Lopetegui) with social media post planning and the implementation of custom agents and GPTs using ChatGPT as Large Language Model.",

              "Edited the videos for Tania's YouTube channel using Adobe Premiere Pro.",
            ],
            link: {
              label: "Watch YouTube channel",
              url: "https://www.youtube.com/@taniapinedalopetegui",
            },
          },
        ],
      },
      {
        title: "Sales",
        items: [
          {
            company: "Platzi",
            role: "Sales Specialist | Temporary",
            dates: "Nov 2024 – Jan 2025",
            bullets: [
              "Provided personalized advice to potential customers during the Black Friday and holiday season campaigns, resolving technical questions about the platform and closing subscriptions.",
              "Developed negotiation and assertive communication skills to connect users' learning needs with Platzi's educational offering.",
              "Actively contributed to meeting the season's sales targets through efficient management of leads and payment links.",
            ],
          },
        ],
      },
      {
        title: "Web Development",
        items: [
          {
            company: "Perfila.ai",
            role: "Web Developer & Prompt Engineer | Freelance Project",
            dates: "Mar 2026 – Jul 2026",
            bullets: [
              "Participated in the development of a career guidance platform targeting the Latin American job market.",
              
              "Configured a multi-block conversational agent powered by the Anthropic API, with cultural calibration for each LATAM country.",
            ],
            documents: [
              { label: "View employment certificate", url: "/docs/certificado-perfila.pdf" },
            ],
          },
        ],
      },
      {
        title: "Educational Content Auditing",
        items: [
          {
            company: "Perfila.ai",
            role: "Educational Content Auditor | Freelance Project",
            dates: "Apr 2025 – Jul 2025",
            bullets: [
              "Reviewed all of the educational content on the Perfila.ai platform to provide quantitative and qualitative feedback to the startup's co-founder (Michelle Engelmann), with the goal of improving content quality before its public launch.",
            ],
            documents: [
              { label: "View employment certificate", url: "/docs/certificado-perfila.pdf" },
            ],
          },
          {
            company: "Platzi",
            role: "Quality Control Associate",
            dates: "Nov 2023 – Nov 2024",
            bullets: [
              "Took part in Platzi's Associates program, where I handled quality control for 100+ courses on the platform, including courses on programming, artificial intelligence, digital marketing, English, and soft skills.",
            ],
            documents: [
              { label: "View recommendation letter", url: "/docs/carta-recomendacion-platzi.pdf" },
              { label: "View certificate of participation", url: "/docs/diploma-platzi.pdf" },
            ],
          },
        ],
      },
    ],
  },
  recommendations: {
    title: "Recommendations",
    groups: [
      {
        title: "My current lead",
        items: [
          {
            quote:
              "Working with Diego as the Appointment Setter and Social Media Manager for my brand is a very positive experience. He is disciplined, organized, and responsible, and what I value most is his eagerness to learn and his drive to keep doing his job better and better.\n\nDiego handles my clients' messages with empathy and warmth, protecting my brand's tone and following the guidelines we've defined together. It's very important to me that every person feels heard, and he has carried that care into every conversation.\n\nOn top of that, he has taken the initiative to look for ways to improve our processes with Artificial Intelligence, and he keeps training to bring new ideas to the table. You can tell he truly \"wears the jersey\": he gets involved, takes care of the details, and treats the brand as if it were his own.\n\nI recommend him for his commitment, his kindness and integrity, and his willingness to keep growing alongside the team.",
            author: "Luisa Burgos",
            role: "Founder · Luisa Burgos brand",
          },
        ],
      },
      {
        title: "Other recommendations",
        items: [
          {
            quote: [
              "I worked with Diego during the development of the MVP for Perfila's career guidance assessment, and he was a key piece in making the project functional.\n\nWhenever he didn't know how to solve something technical, he researched it and found a way to get it done. I'd highlight his great attitude, willingness to help, and work ethic.",
              "Diego was part of Perfila's review team for 3 months, and his performance was exceptional. He stands out for his attention to detail, his commitment, and his ability to consistently deliver more than what is asked of him. These qualities make him a key collaborator and a core piece of any team. I highly recommend him for projects that require precision, dedication, and teamwork.",
            ],
            author: "Michelle Engelmann",
            role: "COO · Perfila.ai",
          },
          {
            quote:
              "I had the privilege of working with Diego during a key period for my company, and honestly, his contribution was invaluable. From day one he showed a level of commitment you rarely see: always willing to help, fast, holding himself to a high standard of quality, and bringing a proactive attitude that made a real difference.\n\nHe is not only a talented programmer with exceptional technical skills and a solution-oriented mindset, but also someone who goes all in for the team and the project. His constant willingness to learn, adapt, and deliver beyond what was expected made him a cornerstone for us.\n\nI recommend Diego without hesitation to any company looking for a disciplined, intelligent, self-driven professional with a continuous-improvement mindset. If you have the chance to add him to your team, don't think twice. It will be a great call.",
            author: "Tania Pineda Lopetegui",
            role: "CEO · Amaevolucionar",
          },
          {
            quote:
              "Diego is a professional who is deeply committed to his role. I worked with him for a year, and he stood out for his attention to detail and his commitment to the quality of every project he was assigned. Diego is a strong problem solver, always eager to learn about a wide range of topics, and he stays current with the latest trends in technology. Without a doubt, he will be able to adapt quickly to any team and execute projects efficiently.",
            author: "Ayesha Morales",
            role: "Former Course Director · Platzi",
          },
          {
            quote:
              "I had the privilege of working with Diego during his time as an Associate at Platzi, from November 2023 to November 2024. Throughout the year, Diego demonstrated not only outstanding performance as a Quality Control Associate, but also remarkable personal and professional growth.\n\nDiego meticulously reviewed more than 100 courses, consistently providing valuable feedback that improved the quality of our content. What truly stood out was his ability to adapt and improve, taking on challenges and continuously sharpening his skills. His attention to detail, proactive attitude, and openness to feedback made him an invaluable member of our team.\n\nOver the course of the year, Diego's growth was evident in his increasing confidence, efficiency, and depth of analysis. I have no doubt that his dedication and ever-evolving expertise will make him a great asset to any organization.",
            author: "Sura Cedeño",
            role: "Former Associate Coordinator · Platzi",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Let's work together",
    subtitle:
      "I'm available for freelance projects and remote job opportunities. Drop me a line.",
  },
  footer: {
    madeWith: "Built with Next.js & Tailwind CSS.",
  },
};

export const content: Record<Lang, SiteContent> = { es, en };
