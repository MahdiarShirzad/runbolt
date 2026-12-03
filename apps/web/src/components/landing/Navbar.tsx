import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/content/landing";
import { ScrollHeader } from "./ScrollHeader";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

/**
 * Site header — a server component. Only the scroll-state wrapper and the
 * two active/mobile link islands are client; the logo and CTAs ship no JS.
 * The logo is the first paint element on every marketing route, so it is
 * explicitly priority-loaded.
 */
export function Navbar() {
  return (
    <ScrollHeader>
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link href="/" className="flex items-center rounded-md" aria-label="Runbolt home">
          <Image
            src="/logo.png"
            alt="Runbolt"
            width={802}
            height={180}
            priority
            className="h-7 w-auto"
          />
        </Link>

        <DesktopNav links={navLinks} />

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className="rounded-md px-3 py-2 text-[13.5px] text-muted transition-colors duration-200 hover:text-fg"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-primary px-3.5 py-2 text-[13.5px] font-medium text-button-text transition-colors duration-200 hover:bg-primary-strong"
          >
            Start building
          </Link>
        </div>

        <MobileMenu links={navLinks} />
      </nav>
    </ScrollHeader>
  );
}
