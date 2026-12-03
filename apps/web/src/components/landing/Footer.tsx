import Image from "next/image";
import Link from "next/link";
import { footer, footerColumns } from "@/content/landing";

/** Single shared site footer — every page uses this exact configuration. */
export function Footer() {
  return (
    <footer className="border-t border-line/70 bg-code/50">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div>
            <Link href="/" className="flex items-center rounded-md" aria-label="Runbolt home">
              <Image src="/logo.png" alt="Runbolt" width={802} height={180} className="h-7 w-auto" />
            </Link>
            <p className="pretty mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {footer.blurb}
            </p>
            <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-strong">
              runbolt://execution
            </p>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-[13px] font-semibold text-fg">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-muted transition-colors duration-200 hover:text-fg"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors duration-200 hover:text-fg"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line/70 pt-6 font-mono text-[11px] text-muted-strong sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.legal}</p>
          <p className="text-muted">{footer.meta}</p>
        </div>
      </div>
    </footer>
  );
}
