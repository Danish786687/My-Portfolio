"use client";

import { useEffect, useState } from "react";

const storageKey = "danish-portfolio-motion";

function applyMotionPreference(enabled: boolean) {
  document.documentElement.dataset.motion = enabled ? "on" : "off";
  window.dispatchEvent(new CustomEvent("portfolio:motionchange", { detail: { enabled } }));
}

export default function MotionToggle() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = window.localStorage.getItem(storageKey); } catch { /* Storage may be unavailable in private browsing. */ }
    const initial = saved ? saved === "on" : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(initial);
    applyMotionPreference(initial);
  }, []);

  const toggle = () => {
    const next = !enabled;
    try { window.localStorage.setItem(storageKey, next ? "on" : "off"); } catch { /* The toggle still works for this visit. */ }
    setEnabled(next);
    applyMotionPreference(next);
  };

  return (
    <button className="motion-toggle" type="button" onClick={toggle} aria-pressed={enabled} aria-label={enabled ? "Pause animations" : "Play animations"}>
      <span className={`motion-toggle-indicator ${enabled ? "is-on" : ""}`} aria-hidden="true" />
      <span className="motion-toggle-label">MOTION</span>
      <span className="motion-toggle-state">{enabled ? "ON" : "OFF"}</span>
    </button>
  );
}
