import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "mailto:hello@dreameelite.com" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: "0 64px",
    height: "70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: scrolled ? "rgba(247,247,245,0.94)" : "transparent",
    backdropFilter: scrolled ? "blur(12px)" : "none",
    transition: "background-color 0.5s ease",
  };

  return (
    <>
      <nav data-ocid="nav.panel" style={navStyle}>
        <a
          href="/"
          data-magnetic
          data-ocid="nav.link"
          style={{
            fontFamily: "var(--serif)",
            fontSize: "18px",
            fontWeight: 400,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: scrolled ? "var(--ink)" : "#F5F5F2",
            transition: "color 0.5s ease",
          }}
        >
          Dream Elite
        </a>

        <ul
          style={{ display: "flex", gap: "36px", listStyle: "none" }}
          className="hidden md:flex"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                data-magnetic
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: "10px",
                  fontWeight: 400,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: scrolled
                    ? "var(--ink-muted)"
                    : "rgba(245,245,242,0.7)",
                  transition: "color 0.3s ease",
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: scrolled ? "var(--ink)" : "#F5F5F2",
          }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999,
            backgroundColor: "var(--bg)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "40px",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                fontFamily: "var(--serif)",
                fontSize: "32px",
                fontWeight: 300,
                color: "var(--ink)",
                letterSpacing: "0.05em",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
