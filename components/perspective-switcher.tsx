"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const perspectives = [
  {
    key: "build",
    label: "Build",
    kicker: "PRODUCT / ENGINEERING",
    title: "Turn real needs into useful software.",
    body: "I’m learning to shape an idea from its underlying workflow to a working interface—using Flask, JavaScript, and the fundamentals of full-stack development.",
    link: "#work",
    linkLabel: "Explore selected work",
  },
  {
    key: "solve",
    label: "Solve",
    kicker: "C++ / PROBLEM SOLVING",
    title: "Find the structure inside a hard problem.",
    body: "Regular C++ practice helps me strengthen data structures, algorithms, and the habit of breaking a complicated challenge into clear steps.",
    link: "https://github.com/Danish786687/cpp-code",
    linkLabel: "See my C++ practice",
  },
  {
    key: "contribute",
    label: "Contribute",
    kicker: "CLUBS / HACKATHONS",
    title: "Build better ideas with other people.",
    body: "As a student coordinator in mArvIn and an active Qubitz member, I’m learning through shared projects, campus activity, and hackathon collaboration.",
    link: "#community",
    linkLabel: "Explore community work",
  },
];

export default function PerspectiveSwitcher() {
  const [active, setActive] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const selected = perspectives[active];

  useEffect(() => {
    const syncMotionPreference = () => setMotionEnabled(document.documentElement.dataset.motion !== "off" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    syncMotionPreference();
    document.addEventListener("portfolio:motionchange", syncMotionPreference);
    return () => document.removeEventListener("portfolio:motionchange", syncMotionPreference);
  }, []);

  return (
    <div className="perspective-switcher" aria-label="Explore my approach">
      <div className="perspective-tabs" role="tablist" aria-label="Choose a perspective">
        {perspectives.map((item, index) => (
          <button
            className={`perspective-tab ${active === index ? "is-active" : ""}`}
            id={`perspective-tab-${item.key}`}
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="perspective-panel"
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
              event.preventDefault();
              const step = event.key === "ArrowRight" ? 1 : -1;
              const next = (active + step + perspectives.length) % perspectives.length;
              setActive(next);
              document.getElementById(`perspective-tab-${perspectives[next].key}`)?.focus();
            }}
          >
            <span>0{index + 1}</span>{item.label}<b aria-hidden="true">↗</b>
          </button>
        ))}
      </div>
      <div className="perspective-panel" id="perspective-panel" role="tabpanel" aria-labelledby={`perspective-tab-${selected.key}`}>
        <AnimatePresence mode="wait">
          <motion.div key={selected.key} initial={motionEnabled ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} exit={motionEnabled ? { opacity: 0, y: -8 } : undefined} transition={{ duration: motionEnabled ? .24 : 0 }}>
            <span className="micro-label">{selected.kicker}</span>
            <h3>{selected.title}</h3>
            <p>{selected.body}</p>
            <a className="arrow-link" href={selected.link} target={selected.link.startsWith("http") ? "_blank" : undefined} rel={selected.link.startsWith("http") ? "noreferrer" : undefined}>
              {selected.linkLabel} <span aria-hidden="true">↗</span>
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="perspective-hint">Choose a perspective.</p>
    </div>
  );
}
