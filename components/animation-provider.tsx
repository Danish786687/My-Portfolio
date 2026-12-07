"use client";

import { useEffect } from "react";

export default function AnimationProvider() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let lenis: import("lenis").default | undefined;
    let gsapModule: typeof import("gsap") | undefined;
    let scrollTriggerModule: typeof import("gsap/ScrollTrigger") | undefined;
    let ticker: ((time: number) => void) | undefined;
    let syncMotionPreference: (() => void) | undefined;

    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(([lenisPackage, gsapPackage, scrollTriggerPackage]) => {
      if (disposed) return;
      const gsap = gsapPackage.gsap;
      const ScrollTrigger = scrollTriggerPackage.ScrollTrigger;
      gsapModule = gsapPackage;
      scrollTriggerModule = scrollTriggerPackage;
      gsap.registerPlugin(ScrollTrigger);
      lenis = new lenisPackage.default({
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        respectReducedMotion: true,
      });
      syncMotionPreference = () => {
        const enabled = document.documentElement.dataset.motion !== "off";
        if (enabled) lenis?.start();
        else lenis?.stop();
        gsap.globalTimeline.paused(!enabled);
      };
      document.addEventListener("portfolio:motionchange", syncMotionPreference);
      syncMotionPreference();
      lenis.on("scroll", ScrollTrigger.update);
      ticker = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      disposed = true;
      lenis?.destroy();
      if (syncMotionPreference) document.removeEventListener("portfolio:motionchange", syncMotionPreference);
      if (ticker) gsapModule?.gsap.ticker.remove(ticker);
      scrollTriggerModule?.ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
