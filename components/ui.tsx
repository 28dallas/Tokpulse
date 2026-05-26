import Link from "next/link";
import type { LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonBase = {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
};

const buttonClasses = {
  primary: "bg-white text-ink hover:bg-mint",
  secondary: "border border-line bg-white/5 text-white hover:bg-white/10",
  ghost: "text-muted hover:bg-white/5 hover:text-white"
};

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonBase & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-bold transition",
        buttonClasses[variant],
        className
      )}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonBase & LinkProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      className={cn(
        "focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-bold transition",
        buttonClasses[variant],
        className
      )}
      {...props}
    />
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn("glass rounded-lg p-5", className)}>{children}</section>;
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-md border border-line px-2.5 py-1 text-xs font-bold", className)}>
      {children}
    </span>
  );
}
