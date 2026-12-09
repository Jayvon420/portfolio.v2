// ADD A TOOL: drop its SVG in /public/logos and add one line below.
export type Tech = { name: string; logo: string };
const t = (name: string, file: string): Tech => ({ name, logo: `/logos/${file}.svg` });

export const stackGroups: { title: string; note: string; items: Tech[] }[] = [
  {
    title: "CMS & Frontend", note: "What visitors see",
    items: [
      t("WordPress", "wordpress"), t("Elementor", "elementor"), t("ACF", "acf"), t("HTML5", "html5"),
      t("CSS3", "css3"), t("JavaScript", "javascript"), t("TypeScript", "typescript"), t("React", "react"),
      t("Next.js", "nextjs"), t("Tailwind CSS", "tailwindcss"),
    ],
  },
  {
    title: "Backend & Database", note: "Where the data lives",
    items: [
      t("Node.js", "nodejs"), t("PHP", "php"), t("Java", "java"), t("Prisma", "prisma"), t("PostgreSQL", "postgresql"),
      t("MySQL", "mysql"), t("Neon", "neon"), t("Supabase", "supabase"), t("SQLite", "sqlite"),
    ],
  },
  { title: "Mobile", note: "Apps in your pocket", items: [t("Expo", "expo"), t("React Native", "reactnative")] },
  {
    title: "Infrastructure", note: "Keeping it online",
    items: [t("Ubuntu", "ubuntu"), t("Docker", "docker"), t("Cloudflare", "cloudflare"), t("Tailscale", "tailscale")],
  },
  { title: "AI & Automation", note: "Self-hosted and wired up", items: [t("Ollama", "ollama"), t("n8n", "n8n")] },
];

export const allTech: Tech[] = stackGroups.flatMap((g) => g.items);

// names used in project data that differ from the logo names
const alias: Record<string, string> = { "Prisma ORM": "Prisma", "Advanced Custom Fields (ACF)": "ACF" };
export const techByName = (name: string) => allTech.find((x) => x.name === (alias[name] ?? name));
