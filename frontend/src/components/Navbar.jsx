import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/persona", label: "Personas" },
  { to: "/empresa", label: "Empresas" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On home (dark hero), keep navbar transparent until scrolled.
  const transparent = isHome && !scrolled;

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        transparent
          ? "bg-transparent border-transparent"
          : "bg-white/90 backdrop-blur-md border-b border-silver/30"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link
          to="/"
          data-testid="navbar-logo"
          className={`font-display text-lg tracking-tight ${
            transparent ? "text-cream" : "text-deep"
          }`}
        >
          Dante <span className="font-light">Leija</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-colors ${
                  transparent
                    ? "text-cream/80 hover:text-rose"
                    : "text-ink/70 hover:text-steel"
                } ${isActive ? (transparent ? "!text-rose" : "!text-deep font-medium") : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <a
          href="mailto:contacto@ceolearning.mx"
          data-testid="navbar-email"
          className={`hidden md:inline-block text-xs tracking-[0.2em] uppercase border px-4 py-2 rounded-full transition-colors ${
            transparent
              ? "border-rose/60 text-rose hover:bg-rose hover:text-deep"
              : "border-steel text-steel hover:bg-steel hover:text-cream"
          }`}
        >
          contacto
        </a>

        <button
          aria-label="Abrir menú"
          data-testid="navbar-mobile-toggle"
          className={`md:hidden p-2 ${transparent ? "text-cream" : "text-deep"}`}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-silver/30">
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                data-testid={`nav-mobile-${l.label.toLowerCase()}`}
                className="text-ink hover:text-steel text-base"
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href="mailto:contacto@ceolearning.mx"
              className="text-steel text-sm uppercase tracking-[0.2em]"
            >
              contacto@ceolearning.mx
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
