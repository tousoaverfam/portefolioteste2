import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Search, X, Star } from "lucide-react";

const NAV = [
  { to: "/", label: "HOME" },
  { to: "/about", label: "ABOUT" },
  { to: "/portfolio", label: "PORTFOLIO" },
  { to: "/projects", label: "PROJECTS" },
  { to: "/contact", label: "CONTACT" },
];

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { location } = useRouterState();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="relative z-30 border-b border-white/5">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-12 md:py-8">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            className="text-white/70 transition hover:text-white"
          >
            {menuOpen ? <X size={22} strokeWidth={1} /> : <Menu size={22} strokeWidth={1} />}
          </button>

          <Link to="/" className="flex flex-col items-center">
            <span className="font-display text-2xl md:text-3xl text-white">B L O G G E R</span>
            <span className="font-display mt-1 text-[10px] tracking-[0.5em] text-white/60">
              D E S I G N
            </span>
          </Link>

          <button aria-label="Search" className="text-white/70 transition hover:text-white">
            <Search size={20} strokeWidth={1} />
          </button>
        </div>

        {/* Primary nav */}
        <nav className="hidden border-t border-white/5 md:block">
          <ul className="mx-auto flex max-w-[1600px] items-center justify-center gap-16 px-6 py-5">
            {NAV.map((item) => {
              const active = location.pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`font-display text-xs tracking-[0.4em] transition ${
                      active ? "text-white" : "text-white/55 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/5 bg-background">
            <ul className="flex flex-col items-center gap-5 py-6">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-xs tracking-[0.4em] text-white/70 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-24">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-16 md:px-12">
          <div className="grid h-12 w-12 place-items-center rounded-full border border-white/30 font-serif-display text-xl text-white">
            B
          </div>
          <ul className="flex flex-col gap-2 text-right">
            {["FACEBOOK", "TWITTER", "PINTEREST"].map((s) => (
              <li
                key={s}
                className="font-display text-[11px] tracking-[0.4em] text-white/60 hover:text-white"
              >
                <a href="#" className="flex items-center justify-end gap-2">
                  <Star size={10} strokeWidth={1} /> {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}