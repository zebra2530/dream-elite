import { motion } from "motion/react";
import { useState } from "react";
import { useGetAllProjects } from "../hooks/useQueries";

const FALLBACK = [
  {
    id: 1,
    title: "Villa Luna",
    location: "Amalfi Coast",
    image: "/assets/generated/portfolio-1.dim_1200x700.jpg",
    aspect: "3/2",
  },
  {
    id: 2,
    title: "Aspen Haven",
    location: "Colorado",
    image: "/assets/generated/portfolio-2.dim_700x1050.jpg",
    aspect: "2/3",
  },
  {
    id: 3,
    title: "Mayfair Residence",
    location: "London",
    image: "/assets/generated/portfolio-3.dim_1400x700.jpg",
    aspect: "2/1",
  },
];
const IMAGES = FALLBACK.map((p) => p.image);
const ASPECTS = FALLBACK.map((p) => p.aspect);

export default function FeaturedProjects() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { data: projects } = useGetAllProjects();

  const items =
    projects && projects.length > 0
      ? projects.slice(0, 3).map((p, i) => ({
          id: Number(p.id),
          title: p.title,
          location: p.location,
          image: IMAGES[i] ?? IMAGES[0],
          aspect: ASPECTS[i] ?? "3/2",
        }))
      : FALLBACK;

  return (
    <section
      id="portfolio"
      data-ocid="portfolio.section"
      className="section-padding"
      style={{ position: "relative" }}
    >
      <div
        className={`portfolio-dim-overlay${hoveredIdx !== null ? " active" : ""}`}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, margin: "-10%" }}
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          marginBottom: "64px",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(40px, 6vw, 80px)",
            fontWeight: 300,
            letterSpacing: "-0.01em",
            lineHeight: 1,
          }}
        >
          Featured Projects
        </h2>
        <span className="label-sm">Selected Work — 2021–2026</span>
      </motion.div>

      <div
        data-ocid="portfolio.list"
        className="proj-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "32px",
          alignItems: "end",
        }}
      >
        {items.map((proj, i) => (
          <motion.article
            key={proj.id}
            data-ocid={`portfolio.item.${i + 1}`}
            className="portfolio-item"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true, margin: "-5%" }}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={i === 1 ? { marginTop: "-80px" } : {}}
          >
            <div style={{ overflow: "hidden", aspectRatio: proj.aspect }}>
              <motion.div
                style={{ width: "100%", height: "100%" }}
                animate={{ scale: hoveredIdx === i ? 1.06 : 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </motion.div>
            </div>
            <div style={{ marginTop: "18px" }}>
              <p
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "22px",
                  fontWeight: 400,
                  letterSpacing: "0.02em",
                }}
              >
                {proj.title}
              </p>
              <p className="label-sm" style={{ marginTop: "6px" }}>
                {proj.location}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .proj-grid { grid-template-columns: 1fr !important; }
          .proj-grid article { margin-top: 0 !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) { .proj-grid { grid-template-columns: repeat(2,1fr) !important; } }
      `}</style>
    </section>
  );
}
