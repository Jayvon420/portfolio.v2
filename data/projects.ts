// ADD A PROJECT: put the screenshot in /public and copy one object. Newest last or first, your choice.
export type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  img: string;
  link: string;
  techStack: string[];
};

const WP = [
  "WordPress",
  "Elementor",
  "JavaScript",
  "Custom CSS",
  "Custom Plugin Development",
  "Web Hosting",
];
const WP_ACF = [
  "WordPress",
  "Elementor",
  "JavaScript",
  "Custom CSS",
  "Advanced Custom Fields (ACF)",
  "Custom Post Types",
  "Custom Plugin Development",
  "Web Hosting",
];

export const projects: Project[] = [
  {
    id: 1,
    title: "DLAR Business Hub",
    category: "Business Management & Compliance",
    img: "/dlar.png",
    link: "https://www.dlar-system.com/",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Radix UI",
      "Lucide React",
      "Prisma ORM",
      "PostgreSQL",
      "Cloud Database Hosting",
      "Authentication & Session Management",
      "Password Hashing",
      "Cloud Object Storage",
      "Email Hosting",
      "Cloud Security & Bot Protection",
      "Toast Notifications",
    ],
    description:
      "A business services website and cloud-based management platform offering business registration, accounting, bookkeeping, tax compliance, HR outsourcing, land titling, right-of-way coordination, and centralized business document management.",
  },
  {
    id: 2,
    title: "Join2Gether BPO",
    category: "BPO & Digital Solutions",
    img: "/Join2gether.png",
    link: "https://join2gether.com",
    techStack: [
      "WordPress",
      "JavaScript",
      "Custom CSS",
      "Custom Plugin Development",
      "Web Hosting",
    ],
    description:
      "A corporate website for a BPO company providing customer service, call center support, digital marketing, graphic design, branding, and web development solutions for businesses.",
  },
  {
    id: 3,
    title: "PaiaFinance",
    category: "Financial Licensing & Advisory",
    img: "/piafinace.png",
    link: "https://paiafinance.world",
    techStack: WP,
    description:
      "A financial licensing and advisory website supporting Forex brokers, cryptocurrency exchanges, and fintech businesses with licensing information, regulatory guidance, KYC/AML compliance, and banking setup services.",
  },
  {
    id: 4,
    title: "DemaFi",
    category: "Global Fintech & Payments",
    img: "/Demafi.png",
    link: "https://demafi.io",
    techStack: WP,
    description:
      "A global financial technology platform focused on cross-border payments, payment gateways, card issuing programs, worldwide remittance, and financial infrastructure for international businesses.",
  },
  {
    id: 5,
    title: "NBMS Inc.",
    category: "Payment Processing Solutions",
    img: "/NBMSINC.png",
    link: "https://nbmsinc.com",
    techStack: WP,
    description:
      "A payment processing solutions website offering online and in-person payments, payment gateways, POS systems, bank transfers, fraud prevention, chargeback management, and business funding solutions.",
  },
  {
    id: 6,
    title: "Karina LeBlanc",
    category: "Personal Brand & Professional Website",
    img: "/Karina-LeBlanc.png",
    link: "https://karinaleblanc.com",
    techStack: WP,
    description:
      "A personal brand website designed to establish a professional online presence, showcase an individual's background, work, achievements, expertise, and professional identity through personal storytelling and professional content.",
  },
  {
    id: 7,
    title: "Carbcoco Inc.",
    category: "Coconut Manufacturing & Industrial Supply",
    img: "/Carbcoco.png",
    link: "https://carbcocoinc-dvo.com/",
    techStack: WP,
    description:
      "A corporate website for a coconut-based manufacturing and trading business in Samal Island, Philippines, focused on coconut product sourcing, bulk and non-bulk supply, and coconut shell charcoal manufacturing for industrial applications.",
  },
  {
    id: 8,
    title: "Goodfellas Media",
    category: "Media & Podcast Platform",
    img: "/Media-GF.png",
    link: "https://media.goodfellas.ph",
    techStack: WP_ACF,
    description:
      "A podcast and interview platform featuring inspiring stories, meaningful conversations, personal experiences, and fresh perspectives from creators, professionals, and storytellers.",
  },

  {
    id: 9,
    title: "Goodfellas Lending",
    category: "Financial Services & Lending",
    img: "/Lending-GF.png",
    link: "https://lending.goodfellas.ph",
    techStack: WP,
    description:
      "A corporate lending website presenting financing solutions for micro and small businesses, medium-sized enterprises, and large commercial and infrastructure projects.",
  },
  {
    id: 10,
    title: "Goodfellas Logistics",
    category: "Logistics & Transportation",
    img: "/Logistics-GF.png",
    link: "https://logistics.goodfellas.ph",
    techStack: WP,
    description:
      "A logistics company website showcasing transportation, freight services, cross-border logistics, cargo storage, supply chain solutions, and shipment coordination.",
  },

  {
    id: 11,
    title: "Goodfellas One Family",
    category: "Nonprofit & Community Outreach",
    img: "/OneFam-GF.png",
    link: "https://onefamily.goodfellas.ph",
    techStack: WP_ACF,
    description:
      "A nonprofit organization website highlighting charitable initiatives, blood donation drives, community outreach, education support, disability assistance, and opportunities for donations and partnerships.",
  },
];
