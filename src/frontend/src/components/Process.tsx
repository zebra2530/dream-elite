import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    num: "01",
    title: "Concept",
    text: "Every project begins with deep listening. We immerse ourselves in your world — your habits, aspirations, and the invisible grammar of how you live — to crystallize a singular design vision.",
    image: "/assets/generated/process-concept.dim_900x600.jpg",
  },
  {
    num: "02",
    title: "Design",
    text: "Spatial plans evolve into fully resolved interior architectures. Every proportion, material, and light condition is considered in photorealistic detail before a single element is procured.",
    image: "/assets/generated/process-design.dim_900x600.jpg",
  },
  {
    num: "03",
    title: "Craft",
    text: "We work exclusively with master craftspeople and heritage ateliers. Each piece is made with intention, and each surface finished by hand — because the best materials reveal themselves slowly.",
    image: "/assets/generated/process-craft.dim_900x600.jpg",
  },
  {
    num: "04",
    title: "Deliver",
    text: "The final installation is orchestrated with precision. We manage every detail — logistics, white-glove installation, styling — so that when you enter, the space is simply perfect.",
    image: null,
  },
];

export default function Process() {
  const rightRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const right = rightRef.current;
    if (!right) return;

    const imgWraps = right.querySelectorAll<HTMLElement>(".proc-img-wrap");
    const observers: IntersectionObserver[] = [];

    let i = 0;
    for (const wrap of imgWraps) {
      const idx = i;
      i++;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveStep(idx);
        },
        { threshold: 0.5 },
      );
      obs.observe(wrap);
      observers.push(obs);
    }

    return () => {
      for (const o of observers) o.disconnect();
    };
  }, [isMobile]);

  const step = STEPS[activeStep];

  return (
    <section
      id="process"
      data-ocid="process.section"
      style={{
        backgroundColor: "var(--bg)",
        padding: isMobile ? "60px 24px" : "120px 64px",
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{ marginBottom: "80px" }}
      >
        <span className="label-sm">Our Process</span>
      </motion.div>

      {!isMobile ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "flex-start",
          }}
        >
          {/* LEFT sticky */}
          <div
            style={{ position: "sticky", top: "15vh", height: "fit-content" }}
          >
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(64px,8vw,100px)",
                  fontWeight: 300,
                  lineHeight: 1,
                  color: "var(--ink)",
                  opacity: 0.15,
                  marginBottom: "20px",
                }}
              >
                {step.num}
              </div>
              <h2
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(44px,5vw,72px)",
                  fontWeight: 300,
                  lineHeight: 1.05,
                  color: "var(--ink)",
                  marginBottom: "28px",
                }}
              >
                {step.title}
              </h2>
              <p
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: "14px",
                  fontWeight: 300,
                  lineHeight: 1.85,
                  color: "var(--ink-muted)",
                  maxWidth: "360px",
                }}
              >
                {step.text}
              </p>
            </motion.div>
            <div style={{ display: "flex", gap: "16px", marginTop: "48px" }}>
              {STEPS.map((s, i) => (
                <button
                  key={s.num}
                  type="button"
                  data-ocid="process.tab"
                  onClick={() => setActiveStep(i)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "var(--sans)",
                    fontSize: "9px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: i === activeStep ? "var(--ink)" : "var(--ink-muted)",
                    paddingBottom: "6px",
                    borderBottom:
                      i === activeStep
                        ? "1px solid var(--ink)"
                        : "1px solid transparent",
                    transition: "all 0.3s ease",
                  }}
                >
                  {s.num}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT images */}
          <div
            ref={rightRef}
            style={{ display: "flex", flexDirection: "column", gap: "48px" }}
          >
            {STEPS.filter((s) => s.image).map((s) => (
              <motion.div
                key={s.num}
                className="proc-img-wrap"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-10%" }}
                style={{ overflow: "hidden" }}
              >
                <motion.div
                  initial={{ scale: 1.12 }}
                  whileInView={{ scale: 1.0 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true, margin: "-10%" }}
                  style={{ transformOrigin: "center" }}
                >
                  <img
                    src={s.image!}
                    alt={`${s.title} process`}
                    style={{
                      width: "100%",
                      aspectRatio: "3/2",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </motion.div>
                <div style={{ marginTop: "14px" }}>
                  <span className="label-sm">
                    {s.num} — {s.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
          {STEPS.map((s) => (
            <div key={s.num}>
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "48px",
                  fontWeight: 300,
                  opacity: 0.15,
                  marginBottom: "12px",
                }}
              >
                {s.num}
              </div>
              <h3
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "36px",
                  fontWeight: 300,
                  marginBottom: "16px",
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: "14px",
                  color: "var(--ink-muted)",
                  lineHeight: 1.8,
                  marginBottom: "24px",
                }}
              >
                {s.text}
              </p>
              {s.image && (
                <img
                  src={s.image}
                  alt={s.title}
                  style={{
                    width: "100%",
                    aspectRatio: "3/2",
                    objectFit: "cover",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
