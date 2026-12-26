import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Akbar Idria",
  initials: "AI",
  url: "https://akbaridria.com",
  location: "Jakarta, Indonesia",
  locationLink: "https://www.google.com/maps/place/jakarta",
  description:
    "Senior Frontend Engineer building fast, scalable, and reliable web applications across fintech, enterprise, and consumer products.",
  summary:
    "Frontend-focused Software Engineer with experience building and maintaining web applications across fintech, enterprise, and consumer products. Skilled in React, TypeScript, Vue.js, and Next.js, with hands-on experience in microfrontend architecture, frontend performance optimization, legacy application modernization, and automated testing. Also experienced in React Native and Node.js, with a track record of contributing to production applications and independently building an Android video toolkit with AI-powered subtitle generation.",
  avatarUrl: "/me.jpeg",
  skills: [
    "React.js",
    "Vue.js",
    "Next.js",
    "Nuxt.js",
    "React Native",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "Grafana",
    "Loki",
    "Tempo",
    "Prometheus",
    "Power BI",
    "Google Data Studio",
    "Google Apps Script",
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "akbaridria15@gmail.com",
    tel: "+6281398368772",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/akbaridria",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/akbaridria/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/a_idria",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:akbaridria15@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Kredit Pintar",
      href: "https://www.kreditpintar.com",
      badges: [],
      location: "Jakarta, Indonesia",
      title: "Software Engineer",
      logoUrl: "/kreditpintar.png",
      start: "Jan 2026",
      end: "Present",
      description:
        "Develop and ship product features for H5 mobile web applications and modern web applications using Vue.js, React, and Next.js. Lead the migration of internal dashboards and operational tools from Vue 2 to Vue 3 using Vite, reducing bundle size by 50% compared with the legacy implementation. Developed the frontend UI for Super Kepi AI Chatbot, implementing its user-facing conversational interface. Establish unit testing standards and maintain a minimum of 85% test coverage to improve frontend code quality and application reliability. Leverage AI tools across the development workflow to accelerate requirement analysis and feature delivery.",
    },
    {
      company: "Infinid Indonesia",
      href: "https://infinid.com",
      badges: [],
      location: "Jakarta, Indonesia",
      title: "Software Engineer",
      logoUrl: "/infinid.png",
      start: "Sep 2024",
      end: "Oct 2025",
      description:
        "Designed and implemented a microfrontend architecture that enabled independent development and deployment across teams, reducing cross-team dependencies and supporting faster feature delivery. Built core frontend features using React and TypeScript, with application page rendering consistently below 500 milliseconds. Built observability pipelines using Loki, Grafana, Tempo, and Prometheus to improve application monitoring and debugging visibility. Developed and maintained a Node.js (Express.js) backend service for PDF generation, as well as core features in the Infinid and Pijar mobile applications using React Native.",
    },
    {
      company: "MNC Innovation Center",
      href: "https://www.mncinnovationcenter.com/",
      badges: [],
      location: "Jakarta, Indonesia",
      title: "Software Engineer",
      logoUrl: "/mnc.png",
      start: "Oct 2022",
      end: "Sep 2024",
      description:
        "Contributed to frontend architecture and performance optimization for large-scale React and Vue applications, using code splitting and lazy loading to improve initial-load performance and avoid unnecessary JavaScript downloads.",
    },
    {
      company: "DDTC",
      href: "https://ddtc.co.id/",
      badges: [],
      location: "Jakarta, Indonesia",
      title: "Software Engineer",
      logoUrl: "/ddtc.png",
      start: "Jul 2021",
      end: "Sep 2022",
      description:
        "Contributed to a large-scale taxation portal for professionals and institutions, implementing a modular Vue.js frontend architecture to reduce code duplication and streamline feature development.",
    },
    {
      company: "PT Bank Mandiri (Persero) Tbk.",
      href: "https://bankmandiri.co.id/",
      badges: [],
      location: "Jakarta, Indonesia",
      title: "Software Engineer",
      logoUrl: "/mandiri.png",
      start: "Jul 2020",
      end: "Jun 2021",
      description:
        "Supported development and maintenance of internal KSM product systems, enhancing UI modules and optimizing dashboard performance.",
    },
    {
      company: "Grab",
      href: "https://grab.com/",
      badges: [],
      location: "Indonesia",
      title: "Merchant Operational Analyst",
      logoUrl: "/grab.png",
      start: "Dec 2018",
      end: "Dec 2019",
      description:
        "Developed reporting automation tools using Google Apps Script, Power BI, and Data Studio, reducing report-generation time by 30%.",
    },
    {
      company: "The eCEOs",
      href: "https://theeceos.com/",
      badges: [],
      location: "Indonesia",
      title: "Project Intern",
      logoUrl: "/eceos.png",
      start: "Mar 2018",
      end: "May 2018",
      description:
        "Built Python scripts to crawl and summarize WhatsApp chat data and analyzed communication patterns to derive business insights.",
    },
  ],
  education: [
    {
      school: "Universitas Al-Azhar Indonesia, Jakarta",
      href: "https://uai.ac.id/",
      degree: "Bachelor’s Degree in Informatics",
      logoUrl: "/uai.png",
      start: "Jan 2015",
      end: "Jan 2019",
    },
  ],
  projects: [
    {
      title: "V2V – AI Captions & Subtitles",
      href: "https://play.google.com/store/apps/details?id=com.anonymous.aerozip",
      dates: "Jan 2026 - Present",
      active: true,
      description:
        "Android video toolkit featuring on-device AI subtitle generation, video compression, format conversion, upscaling, and audio processing, designed around an offline, privacy-first experience.",
      technologies: [
        "React Native",
        "Expo",
      ],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.anonymous.aerozip",
          icon: <Icons.phone />,
        },
      ],
      image: "/v2v.webp",
      video: "",
    },
    {
      title: "Nexoar",
      href: "https://github.com/akbaridria/nexoar",
      dates: "Oct 2025 - Present",
      active: true,
      description:
        "Decentralized options trading dApp on Stacks blockchain featuring liquidity management and payout mechanisms. Users can provide liquidity to earn fees, with locked liquidity and on-chain premium calculation logic ensuring predictable and transparent payouts.",
      technologies: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Drizzle ORM",
        "Tailwind CSS",
        "Shadcn UI",
        "Stacks Blockchain",
        "Clarity",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/akbaridria/nexoar",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://nexoar.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/nexoar.jpeg",
      video: "",
    },
    {
      title: "Domainline",
      href: "https://github.com/akbaridria/domainline",
      dates: "May 2025 - Present",
      active: true,
      description:
        "On-chain domain marketplace for registering, listing, and trading decentralized domains with peer-to-peer ownership transfers and transparent blockchain-backed ownership records.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn UI",
        "Solidity",
        "Viem",
        "Wagmi",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/akbaridria/domainline",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://domainline.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/domainline.jpeg",
      video: "",
    },
    {
      title: "FlashBet Protocol",
      href: "https://github.com/akbaridria/flashbet-contract",
      dates: "Mar 2025 - Present",
      active: true,
      description:
        "Decentralized prediction market on Aptos using Pyth Network oracles, with short-term price betting, liquidity-provider rewards, and smart-contract payouts.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn UI",
        "Move",
        "Aptos Blockchain",
        "Pyth Network",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/akbaridria/flashbet-contract",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://flashbet-contract.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/flashbet.jpeg",
      video: "",
    },
    {
      title: "GeneIP",
      href: "https://github.com/akbaridria/geneip",
      dates: "Feb 2025 - Present",
      active: true,
      description:
        "NFT lineage and intellectual-property graph explorer built on Story Protocol for visualizing relationships between digital assets, ownership provenance, and derivatives.",
      technologies: [
        "Next.js",
        "TypeScript",
        "GraphQL",
        "Story Protocol",
        "Tailwind CSS",
        "ReactFlow",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/akbaridria/geneip",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://geneip.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/geneip.jpeg",
      video: "",
    },
  ],
} as const;
