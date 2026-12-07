"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MotionToggle from "@/components/motion-toggle";

const links = [
  ["Work", "#work"], ["About", "#about"], ["Community", "#community"], ["Learning", "#learning"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <MotionToggle />
        <a className="site-name" href="#home" aria-label="Danish Khan, home"><span>Danish Khan</span><small>BUILDER IN PROGRESS</small></a>
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(([name, href]) => <a key={name} href={href}>{name}</a>)}</nav>
        <a className="header-contact" href="mailto:myselfdanish12@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a>
        <button className={`menu-toggle ${open ? "is-open" : ""}`} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"}><span /><span /></button>
      </header>
      <AnimatePresence>
        {open && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}>
          <div className="mobile-nav-links">{links.map(([name, href], index) => <motion.a key={name} href={href} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.055 }}><span>0{index + 1}</span>{name}<b aria-hidden="true">↗</b></motion.a>)}</div>
          <a className="mobile-email" href="mailto:myselfdanish12@gmail.com">myselfdanish12@gmail.com ↗</a>
        </motion.nav>}
      </AnimatePresence>
    </>
  );
}
