"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fades content up once it scrolls into view. Disabled by the reduced-motion rule in globals.css. */
export default function Reveal({ children, as: Tag = "div", className = "" }: { children: ReactNode; as?: "div" | "section"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
