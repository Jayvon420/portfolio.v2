export type Service = { title: string; desc: string; points: string[]; stack: string[] };
export const services: Service[] = [
  {
    title: "WordPress Development",
    desc: "Custom WordPress websites using Elementor, ACF custom post types, performance optimization, and modern UI design systems.",
    points: ["Custom designs built in Elementor", "Custom post types with ACF", "Custom plugin development", "Speed optimization, hosting and domain setup"],
    stack: ["WordPress", "Elementor", "ACF", "HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Fullstack Development (Next.js)",
    desc: "Modern fullstack applications with scalable architecture, authentication, and API-driven systems.",
    points: ["Authentication and session management", "API-driven architecture", "PostgreSQL databases with Prisma", "Cloud deployment and storage"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
  },
  {
    title: "PHP Custom System Development",
    desc: "Enterprise-level PHP systems built from scratch with secure backend logic and database-driven architecture.",
    points: ["Built from scratch around your process", "Secure backend logic", "Database-driven architecture", "Composer, Bootstrap and jQuery"],
    stack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
  },
];

export const process = [
  { title: "Discover", text: "We talk through the goal, the users and what success looks like." },
  { title: "Design", text: "Structure and look agreed before any code is written." },
  { title: "Build", text: "Clean, tested code with regular progress you can see." },
  { title: "Launch", text: "Deployment, hosting, handover and support after go-live." },
];
