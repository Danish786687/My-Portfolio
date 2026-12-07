import Image from "next/image";
import AmbientField from "@/components/ambient-field";
import HeroTitle from "@/components/hero-title";
import { getSiteUrl } from "@/lib/site-url";

const projects = [
  { number: "01", name: "Civic Grievance Portal", kind: "FULL-STACK · FLASK", description: "A structured way to organize civic grievances, with role-based admin access and triage workflows.", stack: ["Python", "Flask", "HTML / CSS", "JavaScript"], mark: "CIVIC" },
  { number: "02", name: "NAXORA-CAMPUS", kind: "HACKATHON PROTOTYPE", description: "A role-based smart campus portal concept, prototyped with a team at the IMSEC Institute Level Hackathon.", stack: ["Product thinking", "Role-based UX", "Team build"], mark: "CAMPUS" },
  { number: "03", name: "KarmYogAI", kind: "SIH 2026 · LEARNING CONCEPT", description: "A concept for competency-gap discovery and automated MCQ workflows, integrated with iGOT Karmayogi.", stack: ["AI-assisted learning", "Assessment", "iGOT Karmayogi"], mark: "LEARN" },
  { number: "04", name: "AgrinovaX", kind: "SUSTAINABILITY · CONCEPT", description: "An agricultural waste-to-wealth initiative exploring how crop waste could become value-added industrial products.", stack: ["Sustainability", "Agriculture", "Innovation"], mark: "RE:SOURCE" },
  { number: "05", name: "Library Management System", kind: "ACADEMIC MINI-PROJECT", description: "A Flask mini-project for practicing CRUD workflows, library records, and structured data handling.", stack: ["Python", "Flask", "CRUD"], mark: "INDEX" },
  { number: "06", name: "C++ DSA Practice", kind: "ALGORITHMS · CONTINUOUS PRACTICE", description: "A growing collection of C++ exercises in programming fundamentals, data structures, algorithms, and problem solving.", stack: ["C++", "Data structures", "Algorithms"], mark: "O(N)" , link: "https://github.com/Danish786687/cpp-code", linkLabel: "Explore the code" },
];

const skills = [
  { title: "Programming", items: "C++ · Python · JavaScript" },
  { title: "Web craft", items: "HTML · CSS · Flask · full-stack fundamentals · MERN exploration" },
  { title: "Problem solving", items: "DSA · algorithmic thinking · LeetCode · Codeforces" },
  { title: "AI / ML", items: "Fundamentals · Generative AI · prompt design" },
  { title: "Engineering", items: "Git · CRUD · auth concepts · SOLID · LLD / HLD exploration" },
  { title: "Tools", items: "VS Code · GitHub · Cursor · v0 · AnythingLLM · Antigravity IDE" },
];

const timeline = [
  { date: "2026 · INTERNAL ROUND", title: "Smart India Hackathon", detail: "KarmYogAI concept at IMSEC · Certificate of Appreciation" },
  { date: "2026 · INSTITUTE LEVEL", title: "IMSEC Hackathon", detail: "NAXORA-CAMPUS prototype with Anshika Tyagi, Insiya Zaidi, and Ridhima Pandey" },
  { date: "SEPT 2026 — NOW", title: "mArvIn Club", detail: "Student Coordinator · IMSEC" },
  { date: "ONGOING", title: "Qubitz Tech Club", detail: "Active Member · IMSEC" },
];

const learning = [
  ["CERTIFICATION", "Python Essentials 1", "Cisco Networking Academy · Aug 2026"],
  ["LEARNING MODULES", "Google AI-ML Virtual Internship", "AICTE–EduSkills · Modules completed"],
  ["WORKSHOP", "Generative AI", "Google Cloud workshop enrollment · SmartBridge"],
  ["MODULES", "Prompt Design", "Google Skills · Modules completed"],
];

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Danish Khan",
    description: "Computer Science & Engineering student specializing in AI & ML at IMS Engineering College, Ghaziabad.",
    email: "myselfdanish12@gmail.com",
    url: getSiteUrl().toString(),
    sameAs: ["https://github.com/Danish786687", "https://www.linkedin.com/in/danish-khan-77b089399/"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "IMS Engineering College", address: "Ghaziabad, India" },
    knowsAbout: ["C++", "Data Structures and Algorithms", "Python", "Flask", "Full-Stack Web Development", "Artificial Intelligence", "Machine Learning"],
  };
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <section className="hero section-shell" id="home" aria-labelledby="hero-title">
        <div className="hero-grid" />
        <AmbientField />
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><span className="status-dot" /> ENGINEERING · PRODUCT · COMMUNITY</div>
          <HeroTitle />
          <p className="hero-intro">A second-year CSE (AI & ML) student at IMSEC. I turn curiosity into <span>useful software</span>, explore hard problems, and build alongside people who care.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore selected work <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="mailto:myselfdanish12@gmail.com">Let’s connect <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-bottomline"><span>STUDENT BUILDER · HACKATHON PROBLEM-SOLVER</span><span>GHAZIABAD, INDIA</span></div>
        </div>
        <div className="hero-portrait-wrap" data-reveal>
          <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
          <div className="hero-portrait-frame">
            <Image src="/images/danish-khan-portrait.jpeg" alt="Danish Khan, Computer Science and Engineering student" fill priority sizes="(max-width: 760px) 76vw, 36vw" className="hero-portrait" />
            <div className="portrait-shade" />
            <div className="portrait-caption"><span>01 / DANISH KHAN</span><span>BUILDING WITH INTENT</span></div>
          </div>
          <div className="portrait-note"><span className="note-rule" /> Learning by building, one project at a time.</div>
        </div>
        <a className="scroll-cue" href="#craft"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
        <span className="hero-index">DK / 2026</span>
      </section>

      <section className="career-highlights section-shell" aria-label="Portfolio highlights">
        <div><strong>02</strong><span>YEAR B.TECH · CSE / AI & ML</span></div>
        <div><strong>06</strong><span>PROJECTS & PRACTICE BUILDS</span></div>
        <div><strong>02</strong><span>TECH CLUB COMMUNITIES</span></div>
        <a href="#work" aria-label="Explore project highlights">EXPLORE THE WORK <span aria-hidden="true">↘</span></a>
      </section>

      <section className="manifesto section-shell" id="craft">
        <div className="section-kicker" data-reveal><span>01 — POINT OF VIEW</span><span>AN ENGINEER IN PROGRESS</span></div>
        <div className="manifesto-layout">
          <h2 className="manifesto-title" data-reveal>Curiosity first.<br /><em>Then make</em> it real.</h2>
          <div className="manifesto-copy" data-reveal>
            <span className="micro-label">A NOTE ON HOW I BUILD</span>
            <p>Curiosity becomes useful when you make something with it. I’m learning the fundamentals, testing ideas in code, and looking for the human problem behind every system.</p>
            <p>From a Flask workflow to an early AI learning concept, each project is a way to ask better questions—and get a little closer to building software that matters.</p>
            <a className="arrow-link" href="#about">A little more about me <span aria-hidden="true">↘</span></a>
          </div>
        </div>
        <div className="principles" data-reveal>
          <div><span>01</span><strong>Learn by making</strong><small>Small experiments. Real feedback.</small></div>
          <div><span>02</span><strong>Think in systems</strong><small>Understand the flow, not just the screen.</small></div>
          <div><span>03</span><strong>Build with people</strong><small>Better questions start together.</small></div>
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="section-kicker" data-reveal><span>02 — HUMAN</span><span>EDUCATION / DIRECTION</span></div>
        <div className="about-grid">
          <div className="about-heading" data-reveal><span className="micro-label">THE PERSON BEHIND THE BUILD</span><h2>Grounded in<br /><em>curiosity.</em></h2><p>Second-year B.Tech student at IMS Engineering College, Ghaziabad, focused on Computer Science & Engineering with an AI & ML specialization.</p><p className="about-detail">AKTU · Section CSEAIML1 · Expected graduation 2029</p><a className="arrow-link" href="https://www.linkedin.com/in/danish-khan-77b089399/" target="_blank" rel="noreferrer">Find me on LinkedIn <span aria-hidden="true">↗</span></a></div>
          <div className="about-photo" data-reveal><Image src="/images/danish-khan-outdoors.jpeg" alt="Danish Khan outdoors in Ghaziabad" fill sizes="(max-width: 760px) 90vw, 38vw" /><span className="photo-label">OUTSIDE THE IDE · 02</span></div>
          <div className="education-panel" data-reveal><span className="micro-label">EDUCATION / 2025 — 2029</span><h3>IMS Engineering College</h3><p>Ghaziabad · AKTU<br />B.Tech, Computer Science & Engineering<br />Artificial Intelligence & Machine Learning</p><div className="academic-stats"><div><strong>9.28</strong><span>FIRST-YEAR CGPA</span></div><div><strong>2029</strong><span>EXPECTED GRADUATION</span></div></div></div>
        </div>
        <div className="academic-strip" data-reveal><span>ACADEMIC RECORD</span><div><strong>94.8%</strong><small>CLASS 10</small></div><i /> <div><strong>92.4%</strong><small>CLASS 12</small></div><i /> <div><strong>9.41</strong><small>SEMESTER 1 SGPA</small></div><i /> <div><strong>9.14</strong><small>SEMESTER 2 SGPA</small></div></div>
      </section>

      <section className="work section-shell" id="work">
        <div className="section-kicker" data-reveal><span>03 — SIGNAL</span><span>SELECTED PROJECTS · PROTOTYPES · PRACTICE</span></div>
        <div className="work-heading" data-reveal><h2>Ideas, made<br /><em>tangible.</em></h2><p>Some are prototypes. Some are learning projects. Every one is a reason to keep building.</p></div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number} data-reveal>
              <div className={`project-art art-${project.number}`}><span className="project-art-index">{project.number} / DK</span><span className="project-art-mark">{project.mark}</span><span className="art-cross cross-a">+</span><span className="art-cross cross-b">+</span><div className="art-lines" /></div>
              <div className="project-meta"><span>{project.kind}</span><span>{project.number}</span></div>
              <h3>{project.name}</h3><p>{project.description}</p>
              <div className="project-stack">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              {project.link && <a className="arrow-link project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <span aria-hidden="true">↗</span></a>}
            </article>
          ))}
        </div>
        <div className="github-callout" data-reveal><span className="micro-label">CODE IN THE OPEN</span><p>A work in progress, shared as it grows.</p><a className="button button-outline" href="https://github.com/Danish786687" target="_blank" rel="noreferrer">Explore my GitHub <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="skills section-shell" id="skills">
        <div className="section-kicker" data-reveal><span>04 — TOOLKIT</span><span>CAPABILITIES / CURIOSITIES</span></div>
        <div className="skills-heading" data-reveal><h2>Tools for the<br /><em>next question.</em></h2><p>Skills are a snapshot, not a scoreboard. Here’s what I work with—and what I’m actively learning.</p></div>
        <div className="skill-list">{skills.map((skill, index) => <div className="skill-row" key={skill.title} data-reveal><span className="skill-number">0{index + 1}</span><h3>{skill.title}</h3><p>{skill.items}</p><span className="skill-arrow">↗</span></div>)}</div>
      </section>

      <section className="scale section-shell" id="community">
        <div className="section-kicker" data-reveal><span>05 — SCALE</span><span>COLLABORATION / CONTRIBUTION</span></div>
        <div className="scale-layout">
          <div className="scale-intro" data-reveal><span className="micro-label">BETTER BUILT TOGETHER</span><h2>Ideas grow<br />in <em>good company.</em></h2><p>Hackathons give ideas a deadline. Clubs give learning a community. I’m finding my footing in both.</p><div className="scale-photo"><Image src="/images/danish-khan-campus.jpeg" alt="Danish Khan at IMS Engineering College" fill sizes="(max-width: 760px) 90vw, 38vw" /><span className="photo-label">IMSEC · 03</span></div></div>
          <div className="timeline" data-reveal>{timeline.map((item, index) => <article className="timeline-item" key={item.title}><span className="timeline-marker">0{index + 1}</span><div><span className="micro-label">{item.date}</span><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div>
        </div>
        <div className="team-note" data-reveal><span className="micro-label">WHAT I VALUE</span><p>Collaborative learning, honest feedback, and making room for people to try ambitious ideas.</p></div>
      </section>

      <section className="learning section-shell" id="learning">
        <div className="section-kicker" data-reveal><span>06 — CONTINUOUS</span><span>LEARNING / PRACTICE</span></div>
        <div className="learning-grid"><div data-reveal><h2>Stay<br /><em>in motion.</em></h2><p>Learning is part of the work. These programs and modules reflect the topics I’ve been exploring.</p></div><div className="learning-list">{learning.map(([kind, name, note], index) => <article className="learning-item" key={name} data-reveal><span className="learning-index">0{index + 1}</span><div><span className="micro-label">{kind}</span><h3>{name}</h3><p>{note}</p></div><span className="learning-mark">↗</span></article>)}</div></div>
      </section>

      <section className="future section-shell" id="future">
        <div className="future-noise" />
        <div className="section-kicker" data-reveal><span>07 — FUTURE</span><span>OPEN TO WHAT’S NEXT</span></div>
        <div className="future-content" data-reveal><span className="micro-label">LOOKING AHEAD</span><h2>Make something<br />that <em>moves us forward.</em></h2><p>I’m interested in internships, hackathons, and collaborations where I can contribute, learn from strong teams, and grow into a thoughtful software engineer.</p><a className="button button-primary" href="mailto:myselfdanish12@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a></div>
        <div className="future-signature"><span>THE FUTURE IS BUILT, THEN TAUGHT.</span><span>DK · ENGINEERING IN PROGRESS</span></div>
      </section>

      <footer className="footer section-shell" id="contact">
        <div className="footer-top"><div><span className="micro-label">A NOTE FROM DANISH</span><h2>Thanks for<br /><em>being here.</em></h2></div><div className="footer-contact"><a href="mailto:myselfdanish12@gmail.com">myselfdanish12@gmail.com <span>↗</span></a></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} DANISH KHAN · MADE WITH CURIOSITY</span><div><a href="https://github.com/Danish786687" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/danish-khan-77b089399/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="#home">BACK TO TOP ↑</a></div></div>
      </footer>
    </main>
  );
}
