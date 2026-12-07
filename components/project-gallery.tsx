"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export type PortfolioProject = {
  number: string;
  name: string;
  kind: string;
  description: string;
  stack: string[];
  mark: string;
  category: "product" | "hackathon" | "practice";
  link?: string;
  linkLabel?: string;
};

const filters = [
  { key: "all", label: "All work" },
  { key: "product", label: "Product builds" },
  { key: "hackathon", label: "Hackathons" },
  { key: "practice", label: "Practice" },
] as const;

export default function ProjectGallery({ projects }: { projects: PortfolioProject[] }) {
  const [active, setActive] = useState<(typeof filters)[number]["key"]>("all");
  const [motionEnabled, setMotionEnabled] = useState(true);
  const visibleProjects = useMemo(() => active === "all" ? projects : projects.filter((project) => project.category === active), [active, projects]);

  useEffect(() => {
    const syncMotionPreference = () => setMotionEnabled(document.documentElement.dataset.motion !== "off" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    syncMotionPreference();
    document.addEventListener("portfolio:motionchange", syncMotionPreference);
    return () => document.removeEventListener("portfolio:motionchange", syncMotionPreference);
  }, []);

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter selected work">
        {filters.map((filter) => (
          <button className={`project-filter ${active === filter.key ? "is-active" : ""}`} key={filter.key} type="button" aria-pressed={active === filter.key} onClick={() => setActive(filter.key)}>
            {filter.label}<span>{filter.key === "all" ? projects.length.toString().padStart(2, "0") : projects.filter((project) => project.category === filter.key).length.toString().padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project) => (
            <motion.article className="project-card" key={project.number} layout={motionEnabled} initial={motionEnabled ? { opacity: 0, y: 18 } : false} animate={{ opacity: 1, y: 0 }} exit={motionEnabled ? { opacity: 0, y: -12 } : undefined} transition={{ duration: motionEnabled ? .28 : 0 }}>
              <div className={`project-art art-${project.number}`}><span className="project-art-index">{project.number} / DK</span><span className="project-art-mark">{project.mark}</span><span className="art-cross cross-a">+</span><span className="art-cross cross-b">+</span><div className="art-lines" /></div>
              <div className="project-meta"><span>{project.kind}</span><span>{project.number}</span></div>
              <h3>{project.name}</h3><p>{project.description}</p>
              <div className="project-stack">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              {project.link && <a className="arrow-link project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <span aria-hidden="true">↗</span></a>}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
