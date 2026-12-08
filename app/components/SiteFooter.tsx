import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 mt-auto border-t border-phosphor/15 bg-[#f4f7f5]/70 backdrop-blur-md dark:bg-[#050806]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-[0.7rem] text-zinc-600 sm:flex-row sm:px-10 lg:px-16 dark:text-zinc-500">
        <p className="font-mono tracking-[0.08em]">
          © {new Date().getFullYear()} ROBOCEK · Robotics Club, GCE Kannur
        </p>
        <div className="flex items-center gap-4 uppercase tracking-[0.16em]">
          <a
            href="https://robocek-components.web.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-phosphor"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-phosphor" />
            Components
          </a>
          <span className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" />
          <Link href="#top" className="transition hover:text-phosphor">
            Top
          </Link>
        </div>
      </div>
    </footer>
  );
}
