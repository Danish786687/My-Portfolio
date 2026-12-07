"use client";

import { useEffect } from "react";

export default function ScrollReveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let context: ReturnType<typeof import("gsap").gsap.context> | undefined;
    let disposed = false;
    import("gsap").then(({ gsap }) => {
      if (disposed) return;
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        context = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
            gsap.fromTo(element, { y: 26, opacity: 0 }, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: { trigger: element, start: "top 89%", once: true },
            });
          });
        });
        ScrollTrigger.refresh();
      });
    });
    return () => { disposed = true; context?.revert(); };
  }, []);

  return null;
}
