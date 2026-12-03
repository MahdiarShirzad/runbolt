import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Buttons — one implementation for the whole product surface          */
/* ------------------------------------------------------------------ */

const buttonBase =
  "group relative inline-flex h-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-md px-5 text-[14px] font-medium transition-[transform,background-color,border-color,box-shadow] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary:
    "bg-primary text-button-text shadow-[0_12px_34px_-16px_rgba(199,240,78,0.65)] hover:bg-primary-strong hover:shadow-[0_16px_40px_-14px_rgba(199,240,78,0.55)]",
  secondary:
    "border border-line bg-surface/50 text-fg hover:border-line-strong hover:bg-hover",
  quiet: "px-0 text-muted hover:text-fg",
} as const;

type Variant = keyof typeof variants;

function ButtonInner({ children }: { children: ReactNode }) {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/16 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <Link href={href} className={`${buttonBase} ${variants[variant]} ${className}`} {...rest}>
      <ButtonInner>{children}</ButtonInner>
    </Link>
  );
}

export function ButtonAnchor({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a href={href} className={`${buttonBase} ${variants[variant]} ${className}`} {...rest}>
      <ButtonInner>{children}</ButtonInner>
    </a>
  );
}

export function Button({
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...rest
}: {
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${buttonBase} ${variants[variant]} ${className}`} {...rest}>
      <ButtonInner>{children}</ButtonInner>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Section header — node tick + title + lede                           */
/* ------------------------------------------------------------------ */

/**
 * Eyebrow marker shaped like a graph node: a small square "port" wired to
 * a hairline. Used only where the label adds information; never stacked
 * on every heading by default.
 */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
      <span className="relative flex h-[7px] w-[7px] items-center justify-center" aria-hidden>
        <span className="absolute inset-0 border border-volt/60" />
        <span className="h-[3px] w-[3px] bg-volt" />
      </span>
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = "left",
  size = "default",
  className = "",
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  size?: "default" | "display";
  className?: string;
  id?: string;
}) {
  const centered = align === "center";
  const display = size === "display";
  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow ? (
        <div className={centered ? "flex justify-center" : undefined}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2
        id={id}
        className={`balance ${display ? "display-2" : "font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl"} ${
          eyebrow ? "mt-4" : ""
        }`}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={`pretty mt-4 leading-relaxed text-muted ${
            display ? "text-[16px] sm:text-[17px]" : ""
          }`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
