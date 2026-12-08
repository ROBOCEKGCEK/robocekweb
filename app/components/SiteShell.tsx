import ThemeToggle from "../ThemeToggle";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function SiteShell({
  children,
  footer = true,
}: {
  children: React.ReactNode;
  footer?: boolean;
}) {
  return (
    <div
      id="top"
      className="relative flex min-h-screen flex-col bg-[#f3f6f4] text-zinc-900 dark:bg-[#050806] dark:text-zinc-50"
    >
      <div className="hud-grid pointer-events-none fixed inset-0 opacity-50 dark:opacity-70" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(61,255,154,0.1),transparent_52%)]" />
      <ThemeToggle />
      <SiteHeader />
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
      {footer ? <SiteFooter /> : null}
    </div>
  );
}
