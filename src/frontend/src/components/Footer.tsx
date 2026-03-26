import { motion } from "motion/react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const footerLinks = [
    { label: "Privacy", href: "mailto:hello@dreameelite.com" },
    { label: "Terms", href: "mailto:hello@dreameelite.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ];

  return (
    <footer
      id="contact"
      data-ocid="footer.section"
      style={{
        backgroundColor: "var(--bg)",
        padding: "160px 64px 64px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <hr className="rule" style={{ marginBottom: "80px" }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, margin: "-5%" }}
        style={{ marginBottom: "40px" }}
      >
        <p
          style={{
            fontFamily: "var(--sans)",
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--ink-muted)",
            marginBottom: "20px",
          }}
        >
          Every great space begins with a single conversation.
        </p>
        <div
          style={{
            width: "60px",
            height: "1px",
            backgroundColor: "var(--brass)",
          }}
        />
      </motion.div>

      <motion.a
        href="mailto:hello@dreameelite.com"
        data-ocid="footer.button"
        data-magnetic
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, margin: "-5%" }}
        whileHover={{ opacity: 0.65 }}
        style={{
          display: "block",
          fontFamily: "var(--serif)",
          fontStyle: "italic",
          fontWeight: 300,
          fontSize: "clamp(60px, 13vw, 180px)",
          lineHeight: 0.88,
          color: "var(--ink)",
          letterSpacing: "-0.02em",
          marginBottom: "80px",
        }}
      >
        Let's
        <br />
        Build.
      </motion.a>

      <hr className="rule" style={{ marginBottom: "32px" }} />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--serif)",
            fontSize: "14px",
            fontWeight: 400,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Dream Elite
        </span>

        <div style={{ display: "flex", gap: "28px" }}>
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="label-sm"
              style={{ transition: "color 0.3s ease" }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "var(--ink)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "var(--ink-muted)";
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div style={{ textAlign: "right" }}>
          <p className="label-sm">London / New York</p>
          <p className="label-sm" style={{ marginTop: "4px" }}>
            © {year} ·{" "}
            <a href={caffeineUrl} style={{ color: "inherit" }}>
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
