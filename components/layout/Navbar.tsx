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
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition duration-300 ${scrolled || open ? "border-b border-line bg-ink/75 backdrop-blur-md" : ""}`}
      >
        <motion.div
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent"
          style={{ scaleX: progress }}
        />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
          <Link
            href="/"
            className="text-xl font-bold tracking-wide"
            aria-label="Home"
          >
            <span className="text-white/40">&lt;</span>
            <span className="text-accent">Jay</span>Von
            <span className="text-white/40"> /&gt;</span>
          </Link>

          <nav className="hidden items-center gap-9 text-sm md:flex">
            {nav.map(({ href, label }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative py-1 transition ${active ? "text-white" : "text-muted hover:text-white"}`}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="nav-line"
                      className="absolute -bottom-0.5 left-0 h-px w-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <ButtonLink href="/contact">Contact me</ButtonLink>
          </div>

          <button
            className="rounded-md p-2 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-6 pt-16 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                ...nav,
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={href}
                    className={`display block py-2 text-6xl ${pathname === href ? "text-accent" : "text-white"}`}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <p className="mt-10 text-sm text-muted">{site.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
