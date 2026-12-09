// ADD A HOBBY PROJECT: copy one object below and edit it. status: "idea" | "building" | "shipped"
export type Hobby = {
  title: string;
  tagline: string;
  description: string;
  status: "idea" | "building" | "shipped";
  stack: string[];
  link?: string;
  repo?: string;
};

export const hobbies: Hobby[] = [
  {
    title: "Personal Finance App",
    tagline: "Track money without the spreadsheet.",
    description: "A side project for tracking income, expenses and budgets. Edit this text as the idea takes shape.",
    status: "idea",
    stack: ["React Native", "Expo", "SQLite"],
  },
  {
    title: "English Tutor App",
    tagline: "Practice English with an AI tutor.",
    description: "A learning app idea that could use my self-hosted AI server for lessons and conversation practice.",
    status: "idea",
    stack: ["Next.js", "Ollama", "PostgreSQL"],
  },
];
