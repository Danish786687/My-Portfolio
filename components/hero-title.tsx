"use client";

import { useEffect, useRef } from "react";

export default function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;
    let animation: { pause: () => void } | undefined;
    let started = false;
    const motionEnabled = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches && document.documentElement.dataset.motion !== "off";
    const startAnimation = () => {
      if (cancelled || started || !motionEnabled()) return;
      started = true;
      import("animejs/lib/anime.es.js").then(({ default: anime }) => {
        if (cancelled || !motionEnabled()) return;
        animation = anime({
          targets: node.querySelectorAll("[data-title-line]"),
          translateY: ["112%", "0%"],
          opacity: [0, 1],
          delay: anime.stagger(115),
          duration: 1050,
          easing: "easeOutExpo",
        });
      });
    };
    const onMotionChange = () => {
      if (motionEnabled()) startAnimation();
      else {
        animation?.pause();
        node.querySelectorAll<HTMLElement>("[data-title-line]").forEach((line) => {
          line.style.opacity = "1";
          line.style.transform = "none";
        });
      }
    };
    document.addEventListener("portfolio:motionchange", onMotionChange);
    startAnimation();
    return () => { cancelled = true; animation?.pause(); document.removeEventListener("portfolio:motionchange", onMotionChange); };
  }, []);

  return <h1 id="hero-title" className="hero-title" ref={ref}>
    <span className="title-line"><span data-title-line>Danish</span></span>
    <span className="title-line title-line-accent"><span data-title-line>Khan<span className="title-period">.</span></span></span>
  </h1>;
}
