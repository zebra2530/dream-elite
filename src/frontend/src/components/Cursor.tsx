import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);
  const [expanded, setExpanded] = useState(false);
  const [onLink, setOnLink] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      let tx = e.clientX;
      let ty = e.clientY;
      const magneticEls =
        document.querySelectorAll<HTMLElement>("[data-magnetic]");
      for (const el of magneticEls) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 70) {
          tx = cx + dx * 0.35;
          ty = cy + dy * 0.35;
        }
      }
      targetRef.current = { x: tx, y: ty };
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(".portfolio-item")) {
        setExpanded(true);
        setOnLink(false);
      } else if (target.closest("a, button, [data-magnetic]")) {
        setOnLink(true);
        setExpanded(false);
      } else {
        setExpanded(false);
        setOnLink(false);
      }
    };

    const animate = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.14;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.14;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${posRef.current.x}px`;
        cursorRef.current.style.top = `${posRef.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(rafRef.current);
    };
  }, [visible]);

  return (
    <div
      ref={cursorRef}
      id="custom-cursor"
      className={[
        expanded ? "cursor-expanded" : "",
        onLink ? "cursor-link" : "",
        visible ? "" : "opacity-0",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="cursor-label">View</span>
    </div>
  );
}
