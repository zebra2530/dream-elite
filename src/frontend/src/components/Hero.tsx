import {
  animate,
  motion,
  stagger,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  useEffect(() => {
    const lines = [line1Ref.current, line2Ref.current].filter(
      Boolean,
    ) as HTMLElement[];
    // Initial state
    for (const el of lines) el.style.transform = "translateY(110%)";
    if (subRef.current) {
      subRef.current.style.opacity = "0";
      subRef.current.style.transform = "translateY(16px)";
    }
    if (scrollIndicatorRef.current)
      scrollIndicatorRef.current.style.opacity = "0";

    const timeout = setTimeout(() => {
      animate(
        lines,
        { transform: "translateY(0%)" },
        { duration: 1.4, delay: stagger(0.15), ease: [0.16, 1, 0.3, 1] },
      );
      setTimeout(() => {
        if (subRef.current)
          animate(
            subRef.current,
            { opacity: 1, transform: "translateY(0px)" },
            { duration: 1, ease: "easeOut" },
          );
      }, 900);
      setTimeout(() => {
        if (scrollIndicatorRef.current)
          animate(
            scrollIndicatorRef.current,
            { opacity: 1 },
            { duration: 0.8 },
          );
      }, 1300);
    }, 200);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      data-ocid="hero.section"
      style={{
        position: "relative",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.div
        ref={imgRef}
        style={{ position: "absolute", inset: 0, y: imgY }}
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.0, ease: "easeOut" }}
      >
        <img
          src="/assets/generated/hero-interior.dim_1920x1080.jpg"
          alt="Dream Elite — Cinematic Interior"
          style={{
            width: "100%",
            height: "115%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.38)",
          }}
        />
      </motion.div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 40px",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--serif)",
            fontWeight: 300,
            fontStyle: "italic",
            fontSize: "clamp(64px, 12vw, 160px)",
            lineHeight: 0.9,
            color: "#F5F5F2",
            letterSpacing: "-0.01em",
            marginBottom: "28px",
          }}
        >
          <span style={{ display: "block", overflow: "hidden" }}>
            <span ref={line1Ref} style={{ display: "block" }}>
              Dream
            </span>
          </span>
          <span style={{ display: "block", overflow: "hidden" }}>
            <span ref={line2Ref} style={{ display: "block" }}>
              Elite
            </span>
          </span>
        </h1>
        <p
          ref={subRef}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "10px",
            fontWeight: 300,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(245,245,242,0.7)",
          }}
        >
          Curated Interiors. Uncompromising Vision.
        </p>
      </div>

      <div
        ref={scrollIndicatorRef}
        data-magnetic
        style={{
          position: "absolute",
          bottom: "48px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--sans)",
            fontSize: "9px",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(245,245,242,0.6)",
          }}
        >
          Scroll to Explore
        </span>
        <div
          style={{
            width: "1px",
            height: "50px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "1px",
              height: "100%",
              background:
                "linear-gradient(to bottom, transparent, rgba(245,245,242,0.8), transparent)",
              animation: "scrollLine 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
