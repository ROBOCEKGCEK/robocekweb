"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/events", label: "Events" },
  { href: "/projects", label: "Projects" },
  { href: "/downloads", label: "Downloads" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const inDashboard = pathname.startsWith("/dashboard");

  return (
    <header className="sticky top-0 z-50 border-b border-phosphor/15 bg-[#f4f7f5]/80 backdrop-blur-xl dark:bg-[#050806]/75">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo_white.png"
            alt="ROBOCEK logo"
            width={28}
            height={28}
            className="hidden select-none dark:block"
            style={{ width: "auto", height: "auto" }}
          />
          <Image
            src="/logo_black.png"
            alt="ROBOCEK logo"
            width={28}
            height={28}
            className="block select-none dark:hidden"
            style={{ width: "auto", height: "auto" }}
          />
          <span className="flex flex-col leading-none">
            <span className="text-[11px] font-semibold tracking-[0.28em] uppercase">
              ROBOCEK
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.18em] text-phosphor/80 uppercase">
              Mission Control
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full border px-2.5 py-1.5 text-[10px] font-medium tracking-[0.14em] uppercase transition sm:px-3.5 sm:text-[11px] ${
                  active
                    ? "border-phosphor/50 bg-phosphor/10 text-phosphor"
                    : "border-zinc-400/70 text-zinc-700 hover:border-zinc-800 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-phosphor/40 dark:hover:text-zinc-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="https://robocek-components.web.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-zinc-400/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition hover:border-zinc-800 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-phosphor/40 md:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-phosphor animate-pulse" />
            Components
          </a>
          {inDashboard ? (
            <Link
              href="/logout"
              className="inline-flex rounded-full border border-phosphor/40 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-phosphor uppercase sm:px-4 sm:text-[11px]"
            >
              Sign out
            </Link>
          ) : (
            <Link
              href="/login"
              className="inline-flex rounded-full bg-phosphor px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#04140c] uppercase transition hover:bg-[#7fffb8] sm:px-4 sm:text-[11px]"
            >
              Member Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
