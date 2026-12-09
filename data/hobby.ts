// ADD A HOBBY APP: copy one object and edit it.
// youtube: paste the video link (or just the 11-character ID) once you upload your demo. Leave it out until then.
export type Hobby = {
  title: string;
  tagline: string;
  description: string;
  details: string;
  status: "idea" | "building" | "using";
  platform: string;
  builtWith: string;
  stack: string[];
  youtube?: string;
};

export const hobbies: Hobby[] = [
  {
    title: "Personal Finance App",
    tagline: "Track money the way I like it.",
    description:
      "A finance app I built for my own use, installed on my Android phone as an APK.",
    details:
      "I made this app for myself because I wanted a simple, personal way to keep track of my money. It is built with Expo and React Native and runs on Android as an APK. I use it myself, so every screen and feature exists because I actually needed it. It is not a client project, just something I wish existed and decided to build.",
    status: "using",
    platform: "Android (APK)",
    builtWith: "Expo Go",
    stack: ["Expo", "React Native"],
    // youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
  },
  {
    title: "English Tutor App",
    tagline: "Practice English, one lesson at a time.",
    description:
      "A learning app I built for my own English practice, running on Android as an APK.",
    details:
      "An English learning app I built for my own practice and personal preference. It is made with Expo and React Native and installed on my Android phone as an APK. Building it let me experiment with learning features and mobile app development while making something I genuinely use.",
    status: "using",
    platform: "Android (APK)",
    builtWith: "Expo Go",
    stack: ["Expo", "React Native"],
    // youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
  },
];
