import Link from "next/link";

const base = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition duration-200";
const variants = {
  primary: "bg-accent text-black hover:bg-accent-soft",
  ghost: "border border-line text-white hover:border-accent/60 hover:text-accent",
};

export function ButtonLink({
  href, children, variant = "primary", external = false, className = "",
}: {
  href: string; children: React.ReactNode; variant?: keyof typeof variants; external?: boolean; className?: string;
}) {
  const cls = `${base} ${variants[variant]} ${className}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}
