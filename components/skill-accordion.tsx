"use client";

import { useState } from "react";

type Skill = { title: string; items: string };

export default function SkillAccordion({ skills }: { skills: Skill[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="skill-list">
      {skills.map((skill, index) => {
        const isOpen = openIndex === index;
        const panelId = `skill-panel-${index + 1}`;
        return (
          <article className={`skill-row ${isOpen ? "is-open" : ""}`} key={skill.title}>
            <span className="skill-number">0{index + 1}</span>
            <button className="skill-trigger" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenIndex(isOpen ? null : index)}>
              <span>{skill.title}</span><span className="skill-arrow" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <div className="skill-panel" id={panelId} hidden={!isOpen}>
              <p>{skill.items}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
