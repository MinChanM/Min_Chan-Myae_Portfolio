import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, useGLTF } from "@react-three/drei";
import { MeshPhysicalMaterial } from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";

 gsap.registerPlugin(ScrollTrigger);

function GreekWarrior() {
  const group = useRef(null);
  const { scene } = useGLTF("/models/hero-object.glb");
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((item) => {
      if (item.isMesh) {
        item.castShadow = true;
        item.receiveShadow = true;
        item.material = new MeshPhysicalMaterial({
          color: "#c9cdd1",
          metalness: 0.92,
          roughness: 0.2,
          clearcoat: 1,
          clearcoatRoughness: 0.12,
          envMapIntensity: 1.7
        });
      }
    });
    return clone;
  }, [scene]);

  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = Math.sin(clock.elapsedTime * 0.18) * 0.10;
  });

  return <group ref={group}><primitive object={model} scale={2.12} position={[0, -1.06, 0]} /></group>;
}

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0.05, 5.15], fov: 34 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 5]} intensity={2.8} />
      <directionalLight position={[-4, 1, 3]} intensity={1.8} />
      <directionalLight position={[0, 3, -4]} intensity={2.2} />
      <Suspense fallback={null}><GreekWarrior /><Environment preset="studio" /></Suspense>
      <ContactShadows position={[0, -1.12, 0]} opacity={0.2} scale={4.2} blur={2.5} far={3.5} />
    </Canvas>
  );
}

const sections = [
  ["about", "About"], ["work", "Selected Work"], ["strategy", "Strategy"], ["lab", "Digital Lab"], ["contact", "Contact"]
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={() => setOpen(false)}>MIN<span>®</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={19}/> : <Menu size={19}/>}</button>
      <nav className={open ? "nav nav-open" : "nav"}>
        {sections.map(([id, label], index) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}</a>)}
      </nav>
      <a className="header-availability" href="#contact">AVAILABLE FOR SELECT PROJECTS <i /></a>
    </header>
  );
}

function App() {
  const pageRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef}>
      <Header />
      <section className="hero" id="top">
        <div className="hero-topline"><span>INDEPENDENT CREATIVE PRACTICE</span><span>BANGKOK · WORKING WORLDWIDE</span></div>
        <div className="hero-heading">
          <p className="eyebrow">DESIGN · BRAND · DIGITAL · BUSINESS</p>
          <h1>MIN CHAN MYAE</h1>
          <p className="hero-subtitle">Ideas shaped into meaningful experiences.</p>
        </div>
        <div className="hero-art"><HeroScene /></div>
        <div className="hero-bottom">
          <p>Multidisciplinary creative professional<br/>working across design, strategy and technology.</p>
          <a className="scroll-link" href="#work">EXPLORE SELECTED WORK <ArrowDown size={14}/></a>
          <span className="hero-index">01 <i /> 06</span>
        </div>
      </section>

      <section className="intro section" id="about">
        <p className="eyebrow reveal">01 / THE PERSON BEHIND THE WORK</p>
        <div className="intro-grid">
          <h2 className="reveal">Creative by nature.<br/><span>Strategic by design.</span></h2>
          <div className="intro-body reveal">
            <p>I work across visual design, branding, marketing and digital experiences — bringing creative thinking and practical problem-solving together.</p>
            <p>This portfolio is a curated view of the work I create, the ideas I explore and the skills I continue to develop.</p>
            <a className="text-link" href="#contact">GET TO KNOW ME <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="profile-placeholder">PROFILE IMAGE / PERSONAL INTRODUCTION</div>
      </section>

      <section className="work section" id="work">
        <div className="section-heading reveal"><p className="eyebrow">02 / CREATIVE UNIVERSE</p><h2>Selected work<span>.</span></h2><p>A selection across visual communication and digital design.</p></div>
        <div className="project-grid">
          {[
            ["01", "Graphic Design", "Posters, advertising, social media and packaging"],
            ["02", "Branding & Visual Identity", "Logo systems, brand guidelines and identity design"],
            ["03", "UI/UX & Digital Products", "Websites, dashboards, applications and interfaces"]
          ].map(([n, title, desc]) => <article className="project-card reveal" key={n}>
            <div className={`project-visual visual-${n}`}><span>{n}</span><div className="visual-mark">{n === "01" ? "FORM" : n === "02" ? "IDENTITY" : "INTERFACE"}</div></div>
            <div className="project-meta"><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={18}/></div>
          </article>)}
        </div>
      </section>

      <section className="statement section" id="strategy">
        <p className="eyebrow reveal">03 / BEYOND THE CANVAS</p>
        <h2 className="reveal">Design with intent.<br/><span>Think in systems.</span></h2>
        <p className="statement-copy reveal">Business & Marketing Strategy · Campaigns · Content · Analysis · Leadership</p>
      </section>

      <section className="lab section" id="lab">
        <p className="eyebrow reveal">04 / EXPERIMENTS & EXPLORATION</p>
        <div className="lab-grid"><h2 className="reveal">The Digital Lab<span>.</span></h2><p className="reveal">A growing collection of development projects, IT experiments, prototypes and things built through curiosity.</p></div>
        <div className="lab-panel reveal"><span>IN PROGRESS</span><strong>BUILD / TEST / LEARN / REPEAT</strong></div>
      </section>

      <footer className="contact section" id="contact">
        <p className="eyebrow reveal">05 / START A CONVERSATION</p>
        <h2 className="reveal">Have a good<br/><span>idea in mind?</span></h2>
        <a className="contact-link reveal" href="mailto:hello@example.com">LET'S TALK <ArrowUpRight size={18}/></a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} MIN CHAN MYAE</span><span>DESIGNED TO EVOLVE.</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}

useGLTF.preload("/models/hero-object.glb");
export default App;
