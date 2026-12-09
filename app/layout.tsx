// import type { Metadata } from "next";
// import "@fontsource-variable/oswald";
// import "./globals.css";
// import { Toaster } from "sonner";
// import { Navbar } from "@/components/layout/Navbar";
// import { Footer } from "@/components/layout/Footer";
// import { site } from "@/data/site";

// export const metadata: Metadata = {
//   title: {
//     default: `${site.name} | ${site.role}`,
//     template: `%s | ${site.name}`,
//   },
//   description:
//     "Full-stack developer in Davao City building Next.js, PHP and WordPress systems, plus a self-hosted AI server.",
//   icons: { icon: "/Logo.svg" },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{ children: React.ReactNode }>) {
//   return (
//     <html lang="en" className="dark" suppressHydrationWarning>
//       <body className="font-sans antialiased">
//         <div
//           aria-hidden
//           className="bg-dots pointer-events-none fixed inset-0 -z-10"
//         />
//         <Navbar />
//         <main>{children}</main>
//         <Footer />
//         <Toaster position="top-right" theme="dark" richColors closeButton />
//       </body>
//     </html>
//   );
// }

import type { Metadata, Viewport } from "next";
import "@fontsource-variable/oswald";
import "./globals.css";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Full-stack developer in Davao City building Next.js, PHP and WordPress systems, plus a self-hosted AI server.",
  icons: { icon: "/Logo.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <div
          aria-hidden
          className="bg-dots pointer-events-none fixed inset-0 -z-10"
        />

        <Navbar />
        <main>{children}</main>
        <Footer />

        <Toaster position="top-right" theme="dark" richColors closeButton />
      </body>
    </html>
  );
}
