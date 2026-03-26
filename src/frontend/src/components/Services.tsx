import { motion } from "motion/react";

const SERVICES = [
  { name: "Bespoke Interiors", num: "01" },
  { name: "Furniture Design", num: "02" },
  { name: "Renovation & Restoration", num: "03" },
];

export default function Services() {
  return (
    <section
      id="services"
      data-ocid="services.section"
      className="section-padding"
      style={{ position: "relative" }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "start",
        }}
        className="svc-grid"
      >
        <div>
          <motion.span
            className="label-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ display: "block", marginBottom: "48px" }}
          >
            Services
          </motion.span>
          <ul
            data-ocid="services.list"
            style={{ listStyle: "none", padding: 0 }}
          >
            {SERVICES.map((svc, i) => (
              <motion.li
                key={svc.num}
                className="svc-item"
                data-ocid={`services.item.${i + 1}`}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{
                  duration: 1.1,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ once: true, margin: "-5%" }}
              >
                <hr className="rule" style={{ marginBottom: "20px" }} />
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    paddingBottom: "20px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "clamp(32px,4.5vw,66px)",
                      fontWeight: 300,
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {svc.name}
                  </span>
                  <span
                    className="label-sm"
                    style={{ flexShrink: 0, paddingLeft: "16px" }}
                  >
                    {svc.num}
                  </span>
                </div>
              </motion.li>
            ))}
            <li>
              <hr className="rule" />
            </li>
          </ul>
        </div>

        <div
          style={{ paddingTop: "80px", paddingLeft: "40px" }}
          className="svc-text"
        >
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            style={{
              fontFamily: "var(--sans)",
              fontSize: "15px",
              fontWeight: 300,
              lineHeight: 1.85,
              color: "var(--ink-muted)",
              maxWidth: "320px",
              marginBottom: "48px",
            }}
          >
            We design environments that endure — spaces that resist the entropy
            of trend and hold their authority for decades. Each commission is a
            singular collaboration, driven by a shared obsession with the
            quality of everyday life.
          </motion.p>
          <a
            href="mailto:hello@dreameelite.com"
            data-magnetic
            data-ocid="services.button"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: "var(--sans)",
              fontSize: "10px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--ink)",
              borderBottom: "1px solid var(--rule)",
              paddingBottom: "4px",
              transition: "border-color 0.3s ease",
            }}
          >
            Begin a Conversation <span style={{ fontSize: "16px" }}>→</span>
          </a>
        </div>
      </div>

      <div
        style={{
          marginTop: "80px",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <div
          style={{ width: "45%", overflow: "hidden", marginRight: "-24px" }}
          className="svc-img portfolio-item"
        >
          <motion.img
            src="/assets/generated/portfolio-4.dim_700x980.jpg"
            alt="Interior design study"
            style={{
              width: "100%",
              aspectRatio: "3/4",
              objectFit: "cover",
              display: "block",
            }}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .svc-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .svc-text { padding-top: 0 !important; padding-left: 0 !important; }
          .svc-img { width: 70% !important; margin-right: 0 !important; }
        }
      `}</style>
    </section>
  );
}
