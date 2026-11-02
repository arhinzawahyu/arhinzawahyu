import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "quiet" | "light";
  size?: "md" | "lg";
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 font-heading font-semibold whitespace-nowrap";

const sizes = {
  md: "h-11 px-6 text-body-md",
  lg: "h-[52px] px-8 text-body-lg",
};

export function Button3D({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: Props) {
  const skin = variant === "primary" ? "skeu" : "skeu-quiet";
  return (
    <Link href={href} className={`${base} ${sizes[size]} ${skin} ${className}`}>
      {children}
    </Link>
  );
}
