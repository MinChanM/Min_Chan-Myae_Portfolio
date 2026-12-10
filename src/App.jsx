import { useEffect, useRef } from "react";
import Header from "./components/Header";
import StatueLayer from "./components/StatueLayer";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Work from "./components/Work";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import useActiveSection from "./hooks/useActiveSection";
import useSiteSounds from "./hooks/useSound";

const SECTION_IDS = ["top", "about", "experience", "work", "certificates", "contact"];

export default function App() {
  const pageRef = useRef(null);
  const active = useActiveSection(SECTION_IDS);
  useSiteSounds(active);

  // Section reveal: IntersectionObserver instead of scroll-position maths, so it stays correct when the page height
  // changes (Work tabs, images loading, window resize). Each element fades up once, the first time it is on screen.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = [...(pageRef.current?.querySelectorAll(".reveal") ?? [])];
    if (reduce || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return undefined; }
    const root = document.documentElement;
    root.classList.add("reveal-ready");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        // Also reveal anything already ABOVE the screen (e.g. after a reload mid-page or an anchor jump).
        if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); root.classList.remove("reveal-ready"); };
  }, []);

  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <StatueLayer />
      <main ref={pageRef}>
        <Header active={active} />
        <Hero />
        <About />
        <Experience />
        <Work />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}
