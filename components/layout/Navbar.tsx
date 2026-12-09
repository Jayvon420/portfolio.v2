// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
// import { Menu, X } from "lucide-react";
// import { nav, site } from "@/data/site";
// import { ButtonLink } from "@/components/ui/Button";

// export function Navbar() {
//   const pathname = usePathname();
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);
//   const { scrollYProgress } = useScroll();
//   const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => setOpen(false), [pathname]);
//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   return (
//     <>
//       <header
//         className={`fixed top-0 z-50 w-full transition duration-300 ${scrolled || open ? "border-b border-line bg-ink/75 backdrop-blur-md" : ""}`}
//       >
//         <motion.div
//           className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent"
//           style={{ scaleX: progress }}
//         />
//         <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
//           <Link
//             href="/"
//             className="text-xl font-bold tracking-wide"
//             aria-label="Home"
//           >
//             <span className="text-white/40">&lt;</span>
//             <span className="text-accent">Jay</span>Von
//             <span className="text-white/40"> /&gt;</span>
//           </Link>

//           <nav className="hidden items-center gap-9 text-sm md:flex">
//             {nav.map(({ href, label }) => {
//               const active = pathname.startsWith(href);
//               return (
//                 <Link
//                   key={href}
//                   href={href}
//                   className={`relative py-1 transition ${active ? "text-white" : "text-muted hover:text-white"}`}
//                 >
//                   {label}
//                   {active && (
//                     <motion.span
//                       layoutId="nav-line"
//                       className="absolute -bottom-0.5 left-0 h-px w-full bg-accent"
//                     />
//                   )}
//                 </Link>
//               );
//             })}
//           </nav>

//           <div className="hidden md:block">
//             <ButtonLink href="/contact">Contact me</ButtonLink>
//           </div>

//           <button
//             className="rounded-md p-2 md:hidden"
//             onClick={() => setOpen((o) => !o)}
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//           >
//             {open ? <X /> : <Menu />}
//           </button>
//         </div>
//       </header>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-6 pt-16 md:hidden"
//           >
//             <nav className="flex flex-col gap-2">
//               {[
//                 { href: "/", label: "Home" },
//                 ...nav,
//                 { href: "/contact", label: "Contact" },
//               ].map(({ href, label }, i) => (
//                 <motion.div
//                   key={href}
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.05 * i }}
//                 >
//                   <Link
//                     href={href}
//                     className={`display block py-2 text-6xl ${pathname === href ? "text-accent" : "text-white"}`}
//                   >
//                     {label}
//                   </Link>
//                 </motion.div>
//               ))}
//             </nav>
//             <p className="mt-10 text-sm text-muted">{site.email}</p>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  });

  const links = [
    { href: "/", label: "Home" },
    ...nav.filter((item) => item.href !== "/"),
    { href: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] w-full transition-colors duration-300 ${
          scrolled || open
            ? "border-b border-line bg-ink/90 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <motion.div
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent"
          style={{ scaleX: progress }}
        />

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-10">
          <Link
            href="/"
            className="relative z-[80] shrink-0 text-xl font-bold tracking-wide"
            aria-label="Home"
          >
            <span className="text-white/40">&lt;</span>
            <span className="text-accent">Jay</span>Von
            <span className="text-white/40"> /&gt;</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-6 text-sm lg:flex xl:gap-9">
            {nav.map(({ href, label }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative whitespace-nowrap py-1 transition-colors ${
                    active ? "text-white" : "text-muted hover:text-white"
                  }`}
                >
                  {label}

                  {active && (
                    <motion.span
                      layoutId="nav-line"
                      className="absolute -bottom-1 left-0 h-px w-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="/contact">Contact me</ButtonLink>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="relative z-[80] flex h-10 w-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((previous) => !previous)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? (
              <X size={25} strokeWidth={1.8} />
            ) : (
              <Menu size={25} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-24 lg:hidden"
          >
            <nav className="my-auto flex flex-col gap-2">
              {links.map(({ href, label }, index) => {
                const active =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);

                return (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index }}
                  >
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`display block break-words py-2 text-4xl sm:text-5xl ${
                        active ? "text-accent" : "text-white"
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-10 border-t border-line pt-6">
              <p className="text-xs uppercase tracking-widest text-muted">
                Get in touch
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 block break-all text-sm text-white"
              >
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
