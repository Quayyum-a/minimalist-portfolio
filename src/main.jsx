import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const chapters = [
  { id: 'intro', index: '01', label: 'Introduction' },
  { id: 'engineer', index: '02', label: 'The engineer' },
  { id: 'builder', index: '03', label: 'The builder' },
  { id: 'lab', index: '04', label: 'The experimenter' },
  { id: 'perspective', index: '05', label: 'Perspective' },
  { id: 'contact', index: '06', label: 'Next chapter' },
];

const capabilities = [
  { number: '01', title: 'Frontend systems', copy: 'React, Next.js and TypeScript shaped into interfaces that are clear, expressive and resilient.' },
  { number: '02', title: 'Backend architecture', copy: 'Node.js, NestJS, Java, Spring, Python and FastAPI for dependable products and APIs.' },
  { number: '03', title: 'Mobile & edge', copy: 'React Native and Expo for thoughtful mobile experiences that carry the product with them.' },
  { number: '04', title: 'Data & infrastructure', copy: 'PostgreSQL, Supabase, Docker and deployment workflows that keep ideas moving.' },
  { number: '05', title: 'AI & automation', copy: 'Useful intelligence, integrations and workflows that remove friction from real work.' },
];

const projects = [
  { number: 'A / 04', name: 'PAPYR', type: 'Product concept', copy: 'A handwriting-first digital ledger for small businesses, designed around offline-first workflows and accessible business record-keeping.', tags: ['offline-first', 'mobile', 'product thinking'], meta: 'Currently building', problem: 'Small businesses need records that match the way work actually happens.', approach: 'Turn handwriting into reviewable, correctable structured data with offline-first persistence.', technology: 'Mobile product thinking / offline workflows / recognition systems', outcome: 'An evolving product being built in public.' },
  { number: 'B / 04', name: 'SPLITCORE', type: 'Product concept', copy: 'Financial infrastructure for entertainment payments in Nigeria, starting with QR-code digital tipping for nightlife.', tags: ['payments', 'QR', 'systems'], meta: 'Backend deployed / not launched', problem: 'Tipping and shared payouts are difficult to collect and distribute clearly.', approach: 'Model venues, entertainers, QR codes, payments and payouts as one dependable domain.', technology: 'NestJS / PostgreSQL / Prisma / Redis / BullMQ / Paystack', outcome: 'Core backend and domain model built and deployed; not yet publicly launched.' },
  { number: 'C / 04', name: 'URBANFIX', type: 'Platform concept', copy: 'A service and repair platform, in the making, focused on improving trust and transparency in electronics repair.', tags: ['marketplace', 'trust', 'service design'], meta: 'In the making', problem: 'Repair customers need more confidence in service quality, pricing and progress.', approach: 'Make the repair journey easier to understand for both customers and technicians.', technology: 'Marketplace flows / service design / product engineering', outcome: 'A platform concept in the making.' },
  { number: 'D / 04', name: 'HARBORLINE', type: 'Company / practice', copy: 'The technology company founded by Quayyum, exploring software engineering, AI solutions and white-label engineering capacity.', tags: ['founder', 'software', 'AI'], meta: 'Active practice', problem: 'Teams need thoughtful engineering capacity without losing product context.', approach: 'Combine software engineering, AI solutions and product thinking around meaningful problems.', technology: 'Software systems / AI integrations / delivery workflows', outcome: 'Founder-led practice; current claims intentionally kept broad.' },
];

const experiments = [
  ['AI systems', 'Small agents, prompts and integrations that turn curiosity into useful working prototypes.'],
  ['Learning in public', 'Notes, build updates and technical questions documented while they are still alive.'],
  ['Motion & code', 'Motion graphics, creative coding and interactive web studies where timing, structure and interaction become part of the engineering.'],
];

function App() {
  const [active, setActive] = useState('intro');
  const [menuOpen, setMenuOpen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [opening, setOpening] = useState(true);
  const [flippedProject, setFlippedProject] = useState(null);
  const [pointer, setPointer] = useState({ spotX: 50, spotY: 50, followX: 0, followY: 0 });
  const [ripples, setRipples] = useState([]);
  const sectionRefs = useRef({});

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.6] });
    Object.values(sectionRefs.current).forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (reduced) { setOpening(false); return undefined; }
    const timer = window.setTimeout(() => setOpening(false), 820);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  const goTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setMenuOpen(false);
  };

  const trackHero = (event) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const spotX = ((event.clientX - rect.left) / rect.width) * 100;
    const spotY = ((event.clientY - rect.top) / rect.height) * 100;
    setPointer({ spotX, spotY, followX: spotX - 50, followY: spotY - 50 });
  };

  const addRipple = (event) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRipples((current) => [...current.slice(-3), { id, left: event.clientX - rect.left, top: event.clientY - rect.top }]);
    window.setTimeout(() => setRipples((current) => current.filter((ripple) => ripple.id !== id)), 850);
  };

  return (
    <div className={`site-shell ${reduced ? 'reduced-motion' : ''}`} data-active={active} style={{ '--spot-x': `${pointer.spotX}%`, '--spot-y': `${pointer.spotY}%` }}>
      <div className="grain" aria-hidden="true" />
      <ShatterIntro open={opening} reduced={reduced} onSkip={() => setOpening(false)} />
      <header className="site-header">
        <button className="wordmark" onClick={() => goTo('intro')} aria-label="Back to introduction">
          <span className="wordmark-mark">Q</span><span>QUAYYUM ARIYO</span>
        </button>
        <div className="header-status"><span className="status-dot" /> Lagos / remote / building useful things</div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="chapter-nav">
          <span>{menuOpen ? 'Close' : 'Index'}</span><span className="menu-lines" aria-hidden="true"><i /><i /></span>
        </button>
      </header>

      <nav id="chapter-nav" className={`chapter-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Chapter navigation" aria-hidden={!menuOpen}>
        <div className="nav-kicker">Six chapters / one practice</div>
        {chapters.map((chapter) => (
          <button key={chapter.id} className={active === chapter.id ? 'active' : ''} onClick={() => goTo(chapter.id)} aria-current={active === chapter.id ? 'page' : undefined} tabIndex={menuOpen ? 0 : -1}>
            <span>{chapter.index}</span><strong>{chapter.label}</strong>
          </button>
        ))}
        <div className="nav-footer">Scroll to move through the work<br />or select a chapter</div>
      </nav>

      <main>
        <section id="intro" className="hero section-pad flashlight-host" ref={(el) => { sectionRefs.current.intro = el; }} onPointerMove={trackHero} onPointerDown={addRipple}>
          <div className="flashlight-beam" aria-hidden="true" />
          {ripples.map((ripple) => <span className="pond-ripple" key={ripple.id} style={{ left: ripple.left, top: ripple.top }} aria-hidden="true" />)}
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span>01</span><i aria-hidden="true" /> Software engineer / founder / creative technologist</p>
            <h1 className="follow-text" style={{ transform: reduced ? 'none' : `translate3d(${pointer.followX * 0.035}px, ${pointer.followY * 0.035}px, 0)` }}>I build things<br /><em>at the intersection</em><br />of software, AI <span className="amp">&amp;</span> ideas.</h1>
            <p className="hero-lede">I'm Quayyum Ariyo — a software engineer and founder exploring how technology can solve real problems and create new possibilities.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => goTo('builder')}>Explore the work <span>↘</span></button>
              <button className="text-link" onClick={() => goTo('contact')}>Let's work together <span>↗</span></button>
            </div>
          </div>
          <div className="hero-scene">
            <OrbitScene reduced={reduced} />
            <div className="scene-caption"><span>Interactive study 001</span><span>Orbit / signal / field</span></div>
          </div>
          <div className="hero-bottom"><span>Scroll to enter</span><span className="line" /><span>01—06</span></div>
        </section>

        <section id="engineer" className="chapter section-pad" ref={(el) => { sectionRefs.current.engineer = el; }}>
          <ChapterIntro number="02" label="The engineer" title={<>Engineering is how I turn<br /><em>ideas into working systems.</em></>} copy="The work lives between product intent and technical reality: asking better questions, choosing an appropriate level of complexity, then building the thing so it can hold up in the world." />
          <div className="experience-strip"><div className="experience-label">Selected experience</div><div className="experience-items"><span><b>Present</b> Splitcore / Founder — product &amp; backend engineering</span><span><b>Present</b> Papyr / Founder — product &amp; engineering</span><span><b>2025</b> KonfirmTech Africa / Backend engineer</span></div></div>
          <div className="capability-list">
            {capabilities.map((item) => <article className="capability-row" key={item.number}><span className="row-number">{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p><span className="row-arrow">↗</span></article>)}
          </div>
          <div className="chapter-footer"><span>Software engineer / builder / product thinker</span><a href="https://github.com/Quayyum-a" target="_blank" rel="noreferrer">Visit GitHub <span>↗</span></a></div>
        </section>

        <section id="builder" className="chapter builder section-pad" ref={(el) => { sectionRefs.current.builder = el; }}>
          <ChapterIntro number="03" label="The builder" title={<>Products are<br /><em>proof of thought.</em></>} copy="A selection of product ideas and company work. Each is labelled honestly: what it is, where it stands and what it is trying to make better." />
          <div className="project-stack">
            {projects.map((project, index) => <article className={`project-card ${flippedProject === project.name ? 'is-flipped' : ''}`} key={project.name}>
              <div className="project-card-inner">
                <div className="project-card-face project-card-front"><div className="project-visual"><span className={`project-orb orb-${index + 1}`} /><span className="project-index">{project.number}</span><span className="project-status">{project.meta}</span></div><div className="project-info"><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p>{project.copy}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="project-detail" onClick={() => setFlippedProject(project.name)} aria-expanded={flippedProject === project.name} aria-label={`Open ${project.name} case study`}>Open story <span>↗</span></button></div></div>
                <div className="project-card-face project-card-back"><div className="project-back-head"><span>{project.number} / story</span><button className="story-close" onClick={() => setFlippedProject(null)} aria-label={`Close ${project.name} story`}>Close ×</button></div><div className="story-block"><span>Problem</span><p>{project.problem}</p></div><div className="story-block"><span>Approach</span><p>{project.approach}</p></div><div className="story-block"><span>Technology</span><p>{project.technology}</p></div><div className="story-block"><span>Outcome / status</span><p>{project.outcome}</p></div><button className="project-detail" onClick={() => goTo('contact')}>Discuss this direction <span>↗</span></button></div>
              </div>
            </article>)}
          </div>
        </section>

        <section id="lab" className="chapter lab section-pad" ref={(el) => { sectionRefs.current.lab = el; }}>
          <div className="lab-header"><p className="eyebrow"><span>04</span> The experimenter</p><span className="lab-coordinate">LAB / 51.5072° N, 0.1276° W</span></div>
          <div className="lab-grid"><div><h2>A laboratory for<br /><em>unfinished ideas.</em></h2><p className="section-copy">Not every piece of work needs to become a product. This is where experiments stay visible — a place for making, testing and learning in public.</p><button className="button button-outline" onClick={() => goTo('perspective')}>See the perspective <span>↘</span></button></div><div className="experiment-list">{experiments.map(([title, copy], index) => <div className="experiment-item" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div><b>↗</b></div>)}</div></div>
          <div className="lab-marquee" aria-hidden="true"><span>MAKE / TEST / LEARN / REPEAT / </span><span>MAKE / TEST / LEARN / REPEAT / </span></div>
        </section>

        <section id="perspective" className="chapter perspective section-pad" ref={(el) => { sectionRefs.current.perspective = el; }}>
          <div className="perspective-layout"><div><p className="eyebrow"><span>05</span> Perspective</p><h2>Good technology<br />feels <em>considered.</em></h2></div><div className="principles"><Principle number="01" title="Useful over loud." copy="Technology earns its place by helping someone do something with less friction, more clarity or more possibility." /><Principle number="02" title="Reliability is creative." copy="The most expressive system is one that people can trust when the novelty has worn off." /><Principle number="03" title="Learn by shipping." copy="A tangible prototype turns an abstract question into something that can be tested, shared and improved." /></div></div>
          <div className="quote-line">“Build the useful thing. Then make it feel inevitable.”</div>
        </section>

        <section id="contact" className="chapter contact section-pad" ref={(el) => { sectionRefs.current.contact = el; }}>
          <div className="contact-mark" aria-hidden="true">Q<span>↗</span></div>
          <p className="eyebrow"><span>06</span> The next chapter</p>
          <h2>Have something<br /><em>worth building?</em></h2>
          <p className="contact-copy">I'm open to interesting engineering challenges, product collaborations, creative technology experiments and opportunities to build meaningful things.</p>
          <div className="contact-links"><a href="mailto:quayyumariyo@gmail.com" className="button button-primary">Start a conversation <span>↗</span></a><a href="https://github.com/Quayyum-a" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a href="https://www.linkedin.com/in/quayyum-ariyo-81659337a/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="https://quayyum.wtf/Quayyum%20Ariyo%20Software%20Engineer.pdf" target="_blank" rel="noreferrer">Download CV <span>↓</span></a></div>
          <footer><span>© {new Date().getFullYear()} Quayyum Ariyo</span><span>Software / AI / ideas</span><span>Built with intention</span></footer>
        </section>
      </main>
      <div className="side-rail" aria-hidden="true"><span>QUAYYUM ARIYO — SOFTWARE / AI / IDEAS</span></div>
    </div>
  );
}

function ShatterIntro({ open, reduced, onSkip }) {
  if (!open) return null;
  return <div className={`shatter-intro ${reduced ? 'is-reduced' : ''}`} role="dialog" aria-label="Opening transition" aria-modal="false"><div className="shatter-field" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div><div className="shatter-copy"><span>QUAYYUM ARIYO</span><strong>Software / AI / ideas</strong></div><button className="shatter-skip" onClick={onSkip}>Skip intro <span>↘</span></button></div>;
}

function ChapterIntro({ number, label, title, copy }) {
  return <div className="chapter-intro"><div className="chapter-label"><span>{number}</span><span>{label}</span></div><h2>{title}</h2><p className="section-copy">{copy}</p></div>;
}

function Principle({ number, title, copy }) {
  return <article className="principle"><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>;
}

function OrbitScene({ reduced }) {
  const mountRef = useRef(null);
  const [supported, setSupported] = useState(true);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || reduced) return undefined;
    let cancelled = false;
    let frame;
    let renderer;
    let onResize;
    let onMove;
    import('three').then((THREE) => {
      if (cancelled) return;
      try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { setSupported(false); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, mount.clientWidth / mount.clientHeight, 0.1, 100);
      camera.position.set(0, 0.35, 8.5);
      const group = new THREE.Group();
      scene.add(group);
      const palette = [0xc6a875, 0xe6ddd0, 0x6f7e78, 0x9d705d];
      const material = new THREE.MeshStandardMaterial({ color: palette[0], roughness: 0.24, metalness: 0.7 });
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 5), material);
      group.add(core);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xc6a875, transparent: true, opacity: 0.45, wireframe: true });
      [1.9, 2.5, 3.1].forEach((radius, index) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.008 + index * 0.004, 8, 160), ringMat); ring.rotation.set(index * 0.7, index * 0.55, index * 0.4); group.add(ring); });
      const points = new THREE.Group();
      for (let i = 0; i < 55; i += 1) { const angle = i * 2.399; const radius = 1.6 + (i % 7) * 0.2; const point = new THREE.Mesh(new THREE.SphereGeometry(i % 9 === 0 ? 0.07 : 0.025, 10, 10), new THREE.MeshBasicMaterial({ color: palette[i % palette.length], transparent: true, opacity: 0.88 })); point.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.7) * 0.8, Math.sin(angle) * radius * 0.55); points.add(point); }
      group.add(points);
      const light = new THREE.PointLight(0xe9d9b6, 10, 12); light.position.set(2.5, 2.8, 4); scene.add(light);
      scene.add(new THREE.AmbientLight(0x4c5058, 1.4));
      const pointer = { x: 0, y: 0 };
      onMove = (event) => { const rect = mount.getBoundingClientRect(); pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2; pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2; };
      mount.addEventListener('pointermove', onMove);
      const tick = (time) => { const t = time * 0.00025; group.rotation.y += (pointer.x * 0.22 + t - group.rotation.y) * 0.035; group.rotation.x += (pointer.y * 0.12 - group.rotation.x) * 0.035; core.rotation.x = t * 2; core.rotation.z = t * 1.4; points.rotation.z = -t * 1.2; renderer.render(scene, camera); frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
      onResize = () => { if (!mount.clientWidth) return; camera.aspect = mount.clientWidth / mount.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(mount.clientWidth, mount.clientHeight); };
      window.addEventListener('resize', onResize);
    }).catch(() => setSupported(false));
    return () => { cancelled = true; cancelAnimationFrame(frame); if (onResize) window.removeEventListener('resize', onResize); if (onMove) mount.removeEventListener('pointermove', onMove); if (renderer) { renderer.dispose(); if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement); } };
  }, [reduced]);
  if (reduced || !supported) return <div className="scene-fallback"><div className="fallback-ring ring-one" /><div className="fallback-ring ring-two" /><span>3D study<br /><small>static mode</small></span></div>;
  return <div ref={mountRef} className="orbit-canvas" aria-label="An interactive abstract 3D orbit field" role="img" />;
}

createRoot(document.getElementById('root')).render(<App />);
