"use client";

import { useEffect, useRef } from "react";

export default function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let animation: { pause: () => void } | undefined;
    import("animejs/lib/anime.es.js").then(({ default: anime }) => {
      if (cancelled) return;
      animation = anime({
        targets: node.querySelectorAll("[data-title-line]"),
        translateY: ["112%", "0%"],
        opacity: [0, 1],
        delay: anime.stagger(115),
        duration: 1050,
        easing: "easeOutExpo",
      });
    });
    return () => { cancelled = true; animation?.pause(); };
  }, []);

  return <h1 id="hero-title" className="hero-title" ref={ref}>
    <span className="title-line"><span data-title-line>THE FUTURE IS</span></span>
    <span className="title-line title-line-accent"><span data-title-line>BUILT,</span></span>
    <span className="title-line"><span data-title-line>THEN TAUGHT<span className="title-period">.</span></span></span>
  </h1>;
}
