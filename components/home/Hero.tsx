// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowRight, Github, Facebook, Send } from "lucide-react";
// import Container from "@/components/ui/Container";
// import { ButtonLink } from "@/components/ui/Button";
// import { projects } from "@/data/projects";
// import { site } from "@/data/site";

// /* Rotating last word. Edit this list to change what gets typed. */
// const WORDS = ["ship.", "scale.", "sell.", "last.", "never sleep."];

// function useTypewriter(enabled: boolean) {
//   const [i, setI] = useState(0);
//   const [text, setText] = useState("");
//   const [deleting, setDeleting] = useState(false);

//   useEffect(() => {
//     if (!enabled) return;
//     const word = WORDS[i];
//     const full = !deleting && text === word;
//     const empty = deleting && text === "";
//     const delay = full ? 1600 : empty ? 300 : deleting ? 45 : 90;
//     const timer = setTimeout(() => {
//       if (full) setDeleting(true);
//       else if (empty) { setDeleting(false); setI((n) => (n + 1) % WORDS.length); }
//       else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
//     }, delay);
//     return () => clearTimeout(timer);
//   }, [text, deleting, i, enabled]);

//   return enabled ? text : WORDS[0];
// }

// const K = "#c792ea", S = "#f2c46d", P = "#7cc4ff", D = "#6b7280", G = "#08D665";
// type Tok = [string, string];

// export default function Hero() {
//   const reduce = useReducedMotion();
//   const typed = useTypewriter(!reduce);

//   const code: Tok[][] = [
//     [["// Imagination is more important than knowledge.", D]],
//     [["const ", K], ["jayvon ", "#e5e7eb"], ["= {", D]],
//     [["  role", P], [": ", D], ['"Full-stack developer"', S], [",", D]],
//     [["  based", P], [": ", D], ['"Davao City, PH"', S], [",", D]],
//     [["  stack", P], [": [", D], ['"Next.js"', S], [", ", D], ['"PHP"', S], [", ", D], ['"WordPress"', S], [", ", D], ['"Docker"', S], ["],", D]],
//     [["  shipped", P], [": ", D], [String(projects.length), G], [", ", D], ["// production sites", D]],
//     [["  selfHostedAI", P], [": ", D], ["true", K], [",", D]],
//     [["  hobbyLab", P], [": ", D], ['"coming soon"', S], [",", D]],
//     [["  openToWork", P], [": ", D], ["true", K], [",", D]],
//     [["};", D]],
//   ];

//   return (
//     <section className="relative flex min-h-screen items-center pb-16 pt-28">
//       <Container>
//         <div className="mb-8 flex items-center gap-3">
//           <Image src="/von-pics.png" alt="Portrait of Jayvon" width={56} height={56} className="h-14 w-14 rounded-full object-cover ring-2 ring-accent/60" />
//           <p className="text-sm text-muted">
//             {site.name}
//             <span className="block text-xs text-accent">● available for projects</span>
//           </p>
//         </div>

//         <h1 className="display text-[clamp(3.25rem,9.2vw,9.5rem)]">
//           <span className="sr-only">I build web systems that ship.</span>
//           <span aria-hidden>
//             I build web systems<br />
//             that <span className="text-accent">{typed}</span>
//             <span className="caret ml-1 inline-block h-[0.75em] w-[0.08em] translate-y-[0.05em] bg-accent" />
//           </span>
//         </h1>

//         <div className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
//           <div>
//             <p className="max-w-md text-lg leading-relaxed text-muted">
//               Creative developer crafting modern, scalable, and user-focused digital experiences, from WordPress sites to full-stack platforms.
//             </p>
//             <div className="mt-8 flex flex-wrap items-center gap-4">
//               <ButtonLink href="/contact">Start a project <ArrowRight className="h-4 w-4" /></ButtonLink>
//               <ButtonLink href="/projects" variant="ghost">See my work</ButtonLink>
//               <div className="ml-1 flex gap-2">
//                 {[{ h: site.socials.github, l: "GitHub", I: Github }, { h: site.socials.facebook, l: "Facebook", I: Facebook }, { h: site.socials.telegram, l: "Telegram", I: Send }].map(({ h, l, I }) => (
//                   <a key={l} href={h} target="_blank" rel="noopener noreferrer" aria-label={l}
//                     className="rounded-full border border-line p-2.5 text-muted transition hover:border-accent/60 hover:text-accent"><I className="h-4 w-4" /></a>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <motion.div
//             initial={reduce ? false : { opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//             className="overflow-hidden rounded-xl border border-line bg-black/60 shadow-[0_0_80px_-20px_rgba(8,214,101,0.35)] backdrop-blur"
//           >
//             <div className="flex items-center gap-2 border-b border-line px-4 py-3">
//               <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
//               <span className="ml-3 text-xs text-white/50">about.ts</span>
//             </div>
//             <div className="overflow-x-auto p-5 text-[13px] leading-7 sm:text-sm" role="img" aria-label="Profile summary written as a TypeScript object">
//               {code.map((line, i) => (
//                 <motion.div key={i} initial={reduce ? false : { opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.2, duration: 0.35 }} className="flex">
//                   <span className="mr-4 w-4 select-none text-right text-white/20">{i + 1}</span>
//                   <span className="whitespace-pre">
//                     {line.map(([text, color], j) => <span key={j} style={{ color }}>{text}</span>)}
//                   </span>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </Container>
//     </section>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Facebook, Send } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

const WORDS = ["ship.", "scale.", "sell.", "last.", "never sleep."];

function useTypewriter(enabled: boolean) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const word = WORDS[i];
    const full = !deleting && text === word;
    const empty = deleting && text === "";
    const delay = full ? 1600 : empty ? 300 : deleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (full) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setI((n) => (n + 1) % WORDS.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, i, enabled]);

  return enabled ? text : WORDS[0];
}

const K = "#c792ea";
const S = "#f2c46d";
const P = "#7cc4ff";
const D = "#6b7280";
const G = "#08D665";

type Tok = [string, string];

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(!reduce);

  const code: Tok[][] = [
    [["// Imagination is more important than knowledge.", D]],
    [
      ["const ", K],
      ["jayvon ", "#e5e7eb"],
      ["= {", D],
    ],
    [
      ["  role", P],
      [": ", D],
      ['"Full-stack developer"', S],
      [",", D],
    ],
    [
      ["  based", P],
      [": ", D],
      ['"Davao City, PH"', S],
      [",", D],
    ],
    [
      ["  stack", P],
      [": [", D],
      ['"Next.js"', S],
      [", ", D],
      ['"PHP"', S],
      [", ", D],
      ['"WordPress"', S],
      [", ", D],
      ['"Docker"', S],
      ["],", D],
    ],
    [
      ["  shipped", P],
      [": ", D],
      [String(projects.length), G],
      [", ", D],
      ["// production sites", D],
    ],
    [
      ["  selfHostedAI", P],
      [": ", D],
      ["true", K],
      [",", D],
    ],
    [
      ["  hobbyLab", P],
      [": ", D],
      ['"coming soon"', S],
      [",", D],
    ],
    [
      ["  openToWork", P],
      [": ", D],
      ["true", K],
      [",", D],
    ],
    [["};", D]],
  ];

  return (
    <section className="relative w-full min-w-0 overflow-x-clip pb-16 pt-28 sm:pt-32">
      <Container>
        <div className="mb-8 flex items-center gap-3">
          <Image
            src="/von-pics.png"
            alt="Portrait of Jayvon"
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-accent/60"
          />
          <p className="text-sm text-muted">
            {site.name}
            <span className="block text-xs text-accent">
              ● available for projects
            </span>
          </p>
        </div>

        <h1 className="display max-w-full break-words text-[clamp(2.75rem,9.2vw,9.5rem)]">
          <span className="sr-only">I build web systems that ship.</span>
          <span aria-hidden>
            I build web systems
            <br />
            that <span className="text-accent">{typed}</span>
            <span className="caret ml-1 inline-block h-[0.75em] w-[0.08em] translate-y-[0.05em] bg-accent" />
          </span>
        </h1>

        <div className="mt-10 grid min-w-0 items-start gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Creative developer crafting modern, scalable, and user-focused
              digital experiences, from WordPress sites to full-stack platforms.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <ButtonLink href="/contact">
                Start a project <ArrowRight className="h-4 w-4" />
              </ButtonLink>

              <ButtonLink href="/projects" variant="ghost">
                See my work
              </ButtonLink>

              <div className="flex gap-2">
                {[
                  { h: site.socials.github, l: "GitHub", I: Github },
                  { h: site.socials.facebook, l: "Facebook", I: Facebook },
                  { h: site.socials.telegram, l: "Telegram", I: Send },
                ].map(({ h, l, I }) => (
                  <a
                    key={l}
                    href={h}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={l}
                    className="rounded-full border border-line p-2.5 text-muted transition hover:border-accent/60 hover:text-accent"
                  >
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full min-w-0 overflow-hidden rounded-xl border border-line bg-black/60 shadow-[0_0_80px_-20px_rgba(8,214,101,0.35)] backdrop-blur"
          >
            <div className="flex items-center gap-2 border-b border-line px-3 py-3 sm:px-4">
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#28c840]" />
              <span className="ml-2 text-xs text-white/50">about.ts</span>
            </div>

            <div
              className="overflow-x-auto p-3 text-[11px] leading-7 sm:p-5 sm:text-sm"
              role="img"
              aria-label="Profile summary written as a TypeScript object"
            >
              {code.map((line, i) => (
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.5 + i * 0.2,
                    duration: 0.35,
                  }}
                  className="flex w-max min-w-full"
                >
                  <span className="mr-3 w-4 shrink-0 select-none text-right text-white/20">
                    {i + 1}
                  </span>

                  <span className="whitespace-pre">
                    {line.map(([text, color], j) => (
                      <span key={j} style={{ color }}>
                        {text}
                      </span>
                    ))}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
