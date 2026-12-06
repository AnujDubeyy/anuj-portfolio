import { useState, useEffect, useRef, type ReactNode } from "react";

const projects = [
  {
    number: "01",
    title: "ProjectPulse",
    year: "2026",
    stack: "JavaScript, Prisma, RAG",
    description:
      "Developing an end-to-end Agile project management platform for projects and sprints, with role-based access for PMO, consultant, and user roles. Supports detailed project information, project reports, and sprint report exports. Automatically generates sprints from project start and end dates, removing manual sprint planning. Building RAG-based report generation with Prisma as the database layer.",
    kind: "projectpulse",
    comingSoon: true,
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "02",
    title: "Smriti",
    year: "2026",
    stack: "Next.js, TypeScript, Supabase, Groq, Gemini, Gnani",
    description:
      "Smriti helps older adults facing memory difficulties stay connected with their caregivers and doctors. It offers spoken cognitive assessments, conversations in Hindi, Marathi and English, and a place for caregivers to record everyday observations. Doctors can review assessment results and response timings, while saved recordings stay on the user's device unless explicitly exported.",
    kind: "smriti",
    liveUrl: "https://smritiii.vercel.app/",
    githubUrl: "https://github.com/AnujDubeyy/Smriti",
  },
  {
    number: "03",
    title: "Cybrion Consulting",
    year: "2025",
    stack: "React, Vite, JavaScript, Supabase, PostgreSQL, Vercel",
    description:
      "Designed and developed Cybrion Consulting's cybersecurity advisory website from Figma to production on Vercel. Expanded the platform with a Supabase-backed training catalog, course reader, learner accounts, saved lesson and quiz progress, certificate generation and verification, and an administrator dashboard for course and learner management. Built responsive React interfaces, server-side APIs, authentication workflows and client enquiries. Contributing to a protected risk-assessment tools pilot.",
    kind: "cybrion",
    liveUrl: "https://cybrionconsulting.com/",
    githubUrl: "https://github.com/AnujDubeyy/bluecheck-v2",
  },
  {
    number: "04",
    title: "To-Do List",
    year: "2025",
    stack: "Figma, Browser Storage",
    description:
      "A clean browser-based task manager designed for simple task creation, organization, and persistence, including in-browser note storage. Designed the complete frontend in Figma and translated it into a working application with a dark-themed glassmorphism interface and browser storage persistence.",
    kind: "todo",
    liveUrl: "https://to-do-list-gobi-manchurian.vercel.app/",
    githubUrl: "https://github.com/AnujDubeyy",
  },
];

const skills = [
  ["Languages", "Python, C, JavaScript, TypeScript, HTML/CSS"],
  ["Databases", "MySQL, MongoDB, PostgreSQL, Supabase, Prisma"],
  ["Frameworks", "React, Next.js, Node.js, Express, FastAPI, Flask, WordPress"],
  [
    "Developer Tools",
    "Git, Ollama, Google Colab, VS Code, PyCharm, IntelliJ, Docker",
  ],
  ["Other Tools", "Figma, Affinity, n8n"],
  ["Methodologies", "Agile, Problem Solving"],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionNumber({ children }: { children: ReactNode }) {
  return <span className="section-number">{children}.</span>;
}

function ProjectPreview({ kind, isHovered }: { kind: string; isHovered: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [inView, setInView] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const assets: Record<string, { image: string; video?: string; label: string }> = {
    projectpulse: { image: "/assets/cleanupcrew_shot.png", label: "ProjectPulse RAG AI Workspace" },
    smriti: { image: "/assets/smriti-poster.svg", video: "/assets/smriti_video.mp4", label: "Smriti project demonstration" },
    todo: { image: "/assets/todo_shot.png", video: "/assets/todo_video.mp4", label: "To-Do List App" },
    cybrion: { image: "/assets/cybrion_shot.png", video: "/assets/cybrion_video.mp4", label: "Cybrion Consulting" },
  };
  const asset = assets[kind] ?? assets.projectpulse;
  const comingSoon = kind === "projectpulse";
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (!entry.isIntersecting) setManualPlay(false);
    }, { threshold: 0.15 });
    io.observe(el);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => { io.disconnect(); media.removeEventListener("change", update); };
  }, []);
  const shouldPlay = Boolean(asset.video && inView && !videoFailed && (manualPlay || (motionAllowed && isHovered)));
  useEffect(() => {
    if (!shouldPlay) {
      setVideoReady(false);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => { /* The explicit preview button remains available. */ });
    return () => video.pause();
  }, [shouldPlay]);
  return (
    <div className="project-preview-card" ref={frameRef} onMouseLeave={() => setManualPlay(false)}>
      <img src={asset.image} alt={asset.label} loading="lazy" decoding="async"
        className={`preview-img ${comingSoon ? "preview-blurred" : ""}`} />
      {shouldPlay && (
        <video ref={videoRef} src={asset.video} muted loop playsInline preload="none"
          onPlaying={() => setVideoReady(true)} onError={() => { setVideoFailed(true); setVideoReady(false); }}
          className={`preview-img preview-video ${videoReady ? "preview-video-ready" : ""}`}
          aria-label={asset.label} />
      )}
      {asset.video && !videoFailed && (
        <button type="button" className="preview-play" aria-label={manualPlay ? "Stop video preview" : "Play video preview"}
          onClick={() => setManualPlay((previous) => !previous)}>
          {manualPlay ? "■" : "▶"}
        </button>
      )}
      {comingSoon && <div className="simple-coming-soon-overlay"><span>COMING SOON</span></div>}
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="project-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="card-number">{project.number}</span>
      <ProjectPreview kind={project.kind} isHovered={isHovered} />
      <div className="project-title-row">
        <h3>{project.title}</h3>
        <span>{project.year}</span>
      </div>
      <p className="stack">{project.stack}</p>
      <p>{project.description}</p>
      <div className="project-links">
        {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Live <Arrow />
          </a>
        ) : (
          <span>Coming Soon ✣</span>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
        )}
      </div>
    </article>
  );
}

type ContributionDay = { date: string; count: number; level: number };

function GitHubActivity() {
  const root = useRef<HTMLElement>(null);
  const [days, setDays] = useState<ContributionDay[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetch("https://github-contributions-api.jogruber.de/v4/AnujDubeyy?y=last", { signal: controller.signal });
        if (!response.ok) throw new Error("Contribution request failed");
        const data = await response.json();
        if (!Array.isArray(data.contributions)) throw new Error("Invalid data");
        const valid = data.contributions.filter((d: ContributionDay) =>
          /^\d{4}-\d{2}-\d{2}$/.test(d.date) && Number.isInteger(d.count) && d.count >= 0 &&
          Number.isInteger(d.level) && d.level >= 0 && d.level <= 4
        ).sort((a: ContributionDay, b: ContributionDay) => a.date.localeCompare(b.date));
        if (!valid.length) throw new Error("Empty data");
        setDays(valid);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { observer.disconnect(); void load(); }
    }, { rootMargin: "300px" });
    observer.observe(el);
    return () => { observer.disconnect(); controller.abort(); };
  }, []);
  const first = days?.[0] ? new Date(days[0].date + "T00:00:00Z") : null;
  const start = first ? first.getTime() - first.getUTCDay() * 86400000 : 0;
  const dated = days?.map(d => {
    const date = new Date(d.date + "T00:00:00Z");
    const index = Math.round((date.getTime() - start) / 86400000);
    return { ...d, week: Math.floor(index / 7), weekday: index % 7, month: date.getUTCMonth(), dateObj: date };
  }) ?? [];
  const columns = dated.length ? dated[dated.length - 1].week + 1 : 53;
  const labels = dated.filter((d, index) => index === 0 || d.month !== dated[index - 1].month).filter((d, i, arr) => i === 0 || d.week > arr[i - 1].week + 1);
  return (
    <section className="github-activity" ref={root} aria-label="GitHub activity">
      <a className="github-sticker" href="https://github.com/AnujDubeyy" target="_blank" rel="noreferrer" aria-label="Visit Anuj Dubey on GitHub">
        <img src="/assets/github-sticker.webp" alt="Retro GitHub monitor sticker, @AnujDubeyy" width="191" height="185" loading="lazy" decoding="async" />
      </a>
      <div className="github-panel">
        <div className="github-heading"><h2>// GITHUB_ACTIVITY</h2><span>365 DAYS OF BUILDING THINGS.</span><a href="https://github.com/AnujDubeyy" target="_blank" rel="noreferrer" aria-label="Open GitHub profile">↗</a></div>
        {days ? <div className="github-calendar-scroll">
          <svg className="github-calendar" viewBox={`0 0 ${columns * 13 + 35} 117`} role="img" aria-label="GitHub contribution calendar for the last year">
            {labels.map(d => <text key={d.date} x={35 + d.week * 13} y="11">{d.dateObj.toLocaleString("en", { month: "short", timeZone: "UTC" })}</text>)}
            {[["Mon", 1], ["Wed", 3], ["Fri", 5]].map(([label, row]) => <text key={label} x="0" y={26 + Number(row) * 13}>{label}</text>)}
            {dated.map(d => <rect key={d.date} className={`contribution-level-${d.level}`} x={35 + d.week * 13} y={18 + d.weekday * 13} width="10" height="10" rx="1"><title>{d.date}: {d.count} contributions</title></rect>)}
          </svg>
        </div> : <p className="github-loading">{failed ? "Activity unavailable — view my GitHub profile." : "Loading contribution activity…"}</p>}
        <div className="github-summary"><span>{days ? `> ${days.reduce((sum, d) => sum + d.count, 0).toLocaleString("en-IN")} CONTRIBUTIONS IN THE LAST YEAR.` : "PUBLIC GITHUB ACTIVITY"}</span><span className="github-legend">LESS {Array.from({ length: 5 }, (_, i) => <i key={i} className={`contribution-level-${i}`} />)} MORE</span></div>
      </div>
    </section>
  );
}

function LanternMark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true" fill="none">
    <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="7"/>
    <circle cx="50" cy="50" r="23" stroke="currentColor" strokeWidth="8"/>
    <path d="M25 25H75L69 35H31ZM31 65H69L75 75H25Z" fill="currentColor"/>
  </svg>;
}

const awsBadges = [
  { title: "AWS Academy Cloud Foundations", image: "https://images.credly.com/images/e3541a0c-dd4a-4820-8052-5001006efc85/blob", link: "https://www.credly.com/badges/1c06d1f0-138d-426c-b2de-0d991d42ab5a/public_url", description: "Core AWS services, cloud concepts, architecture, pricing and support." },
  { title: "AWS Academy Cloud Architecting", image: "https://images.credly.com/images/fcafd0c9-42da-4703-a191-0c397203dc1b/blob", link: "https://www.credly.com/badges/3a3c9cc2-b5e8-4330-ae5c-03db6c8d666a/public_url", description: "Designing AWS cloud solutions, infrastructure and architectural best practices." }
];

function FooterSignature() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const render = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight;
      // Track the whole closing scene, reaching the resting position at
      // the actual document bottom even when the footer is taller than a screen.
      const footer = el.closest("footer");
      const footerTop = footer?.getBoundingClientRect().top ?? rect.top;
      const distanceToEnd = Math.max(0,
        document.documentElement.scrollHeight - viewport - window.scrollY);
      const range = Math.max(1, Math.min(viewport * 0.85, rect.height * 1.45));
      const reveal = Math.max(0, Math.min(1, (viewport - rect.top) / range));
      const remaining = motion.matches || distanceToEnd <= 2 ? 0 :
        Math.min(1, distanceToEnd / range, 1 - reveal * 0.35);
      const nameTravel = Math.min(220, rect.height * 0.72);
      const globeTravel = Math.min(320, rect.height * 0.98);
      el.style.setProperty("--signature-shift", `${remaining * nameTravel}px`);
      el.style.setProperty("--globe-shift", `${remaining * globeTravel}px`);
      el.style.setProperty("--signature-scale", String(1 - remaining * 0.095));
      const curtain = motion.matches ? 0 : Math.max(0, Math.min(1,
        Math.min((footerTop + viewport * 0.1) / (viewport * 0.9), distanceToEnd / range)
      ));
      footer?.style.setProperty("--contact-drift", `${-curtain * Math.min(126, viewport * 0.14)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div className="footer-signature" ref={stage}>
      <svg className="footer-wordmark" viewBox="0 0 1200 258" role="img" aria-label="Anuj Dubey">
        <defs><path id="signature-arc" d="M 10 232 Q 600 200 1190 232" /></defs>
        <text textLength="1180" lengthAdjust="spacingAndGlyphs"><textPath href="#signature-arc" startOffset="50%" textAnchor="middle">ANUJ DUBEY</textPath></text>
      </svg>
      <svg className="footer-wireframe" viewBox="0 0 1200 142" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke">
          <path d="M 20 142 Q 600 -140 1180 142" />
          <path d="M 195 142 Q 600 -140 1005 142" />
          <path d="M 360 142 Q 600 -140 840 142" />
          <path d="M 520 142 Q 600 -140 680 142" />
          <path d="M 600 1 V 142" />
          <path d="M 170 78 Q 600 145 1030 78" />
          <path d="M 52 127 Q 600 175 1148 127" />
          <path d="M 370 27 Q 600 65 830 27" />
        </g>
      </svg>
    </div>
  );
}

// Ease vertical desktop wheel and trackpad input; leave touch, zoom and keyboard native.
function useSmoothWheel() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let target = window.scrollY;
    let lastTime = 0;
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    };
    const tick = (time: number) => {
      const elapsed = lastTime ? Math.min(48, time - lastTime) : 16;
      lastTime = time;
      const current = window.scrollY;
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      target = Math.min(max, Math.max(0, target));
      const distance = target - current;
      if (Math.abs(distance) < 2) {
        window.scrollTo({ top: target, behavior: "instant" });
        frame = 0;
        lastTime = 0;
        return;
      }
      const step = distance * (1 - Math.exp(-elapsed / 145));
      window.scrollTo({ top: current + Math.sign(distance) * Math.max(1, Math.abs(step)), behavior: "instant" });
      frame = requestAnimationFrame(tick);
    };
    const wheel = (e: WheelEvent) => {
      if (motion.matches || !pointer.matches || !e.deltaY || e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.cancelable || e.defaultPrevented) {
        stop();
        return;
      }
      let node = e.target instanceof Element ? e.target : null;
      while (node && node !== document.body && node !== document.documentElement) {
        if (node.matches("video, input, textarea, select, [contenteditable], .mobile-menu-overlay") ||
            (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY))) {
          stop();
          return;
        }
        node = node.parentElement;
      }
      e.preventDefault();
      if (!frame) target = window.scrollY;
      target = Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, target + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1)));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", stop);
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("hashchange", stop);
    window.addEventListener("resize", stop);
    motion.addEventListener("change", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("hashchange", stop);
      window.removeEventListener("resize", stop);
      motion.removeEventListener("change", stop);
    };
  }, []);
}

// Keep scroll-linked depth independent of existing hover transforms.
function usePageParallax() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 768px)");
    const hero = document.querySelector<HTMLElement>(".hero");
    type MotionKind = "hero" | "reveal" | "float" | "preview";
    const groups: { selector: string; kind: MotionKind; amount: number }[] = [
      { selector: ".hero-title", kind: "hero", amount: 66 },
      { selector: ".hero-portrait", kind: "hero", amount: -48 },
      { selector: ".hero-aside", kind: "hero", amount: 95 },
      { selector: ".about-heading, .projects-heading, .inline-heading", kind: "reveal", amount: 34 },
      { selector: ".project-card", kind: "reveal", amount: 30 },
      { selector: ".project-preview-card", kind: "preview", amount: 0.045 },
      { selector: ".book-stack", kind: "float", amount: 32 },
      { selector: ".skills-stamp", kind: "float", amount: -25 },
      { selector: ".planet-orbit", kind: "float", amount: 34 },
    ];
    const items = groups.flatMap(({ selector, kind, amount }) =>
      Array.from(document.querySelectorAll<HTMLElement>(selector)).map((el) => ({
        el, kind, amount, previous: 0,
      }))
    );
    const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
    let frame = 0;
    const clear = () => {
      items.forEach((item) => {
        item.el.style.removeProperty("--page-parallax-y");
        item.el.style.removeProperty("--preview-parallax-y");
        item.el.removeAttribute("data-page-parallax");
        item.previous = 0;
      });
    };
    const render = () => {
      frame = 0;
      if (motion.matches) {
        clear();
        return;
      }
      const viewport = Math.max(1, window.innerHeight);
      const factor = mobile.matches ? 0.55 : 1;
      const heroRect = hero?.getBoundingClientRect();
      const heroProgress = heroRect
        ? clamp(-heroRect.top / Math.max(1, heroRect.height), 0, 1)
        : 0;
      // Read all positions before updating styles. The previous offset is
      // subtracted from the bounds to avoid feeding motion back into itself.
      const offsets = items.map((item) => {
        const { el, kind, amount, previous } = item;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return 0;
        if (kind === "hero") return heroProgress * amount * factor;
        const top = rect.top - (kind === "preview" ? 0 : previous);
        const center = top + rect.height / 2;
        if (kind === "reveal") {
          const progress = clamp((viewport - top) / (viewport * 0.40), 0, 1);
          return (1 - progress) * amount * factor;
        }
        const depth = clamp((center - viewport / 2) / (viewport * 0.65), -1, 1);
        if (kind === "preview") return depth * rect.height * amount * factor;
        return depth * amount * factor;
      });
      items.forEach((item, index) => {
        const offset = offsets[index];
        item.el.setAttribute("data-page-parallax", item.kind);
        item.el.style.setProperty(
          item.kind === "preview" ? "--preview-parallax-y" : "--page-parallax-y",
          `${offset.toFixed(2)}px`
        );
        item.previous = offset;
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    motion.addEventListener("change", schedule);
    mobile.addEventListener("change", schedule);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    if (hero) observer?.observe(hero);
    if (document.body) observer?.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      motion.removeEventListener("change", schedule);
      mobile.removeEventListener("change", schedule);
      clear();
    };
  }, []);
}

export default function App() {
  useSmoothWheel();
  usePageParallax();
  const [hoverDarkEnabled, setHoverDarkEnabled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Hover tracking for interactive inverted theme animation
  const [isEduHovered, setIsEduHovered] = useState(false);
  const [eduRipple, setEduRipple] = useState<{
    x: number;
    y: number;
    isDark: boolean;
    key: number;
  } | null>(null);

  // Skills hover theme state
  const [isSkillsHovered, setIsSkillsHovered] = useState(false);
  const [skillsRipple, setSkillsRipple] = useState<{
    x: number;
    y: number;
    isDark: boolean;
    key: number;
  } | null>(null);

  // Certifications hover theme state
  const [isCertHovered, setIsCertHovered] = useState(false);
  const [certRipple, setCertRipple] = useState<{
    x: number;
    y: number;
    isDark: boolean;
    key: number;
  } | null>(null);

  // The page always stays light; only the optional section-hover effect can darken it.
  const eduIsDark = hoverDarkEnabled && isEduHovered;
  const skillsIsDark = hoverDarkEnabled && isSkillsHovered;
  const certIsDark = hoverDarkEnabled && isCertHovered;

  const handleEduMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    setActiveSection("education");
    if (!hoverDarkEnabled || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const targetIsDark = true;
    setEduRipple({ x, y, isDark: targetIsDark, key: Date.now() });
    setIsEduHovered(true);
  };

  const handleEduMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (!hoverDarkEnabled || !isEduHovered) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const targetIsDark = false;
    setEduRipple({ x, y, isDark: targetIsDark, key: Date.now() });
    setIsEduHovered(false);
  };

  const handleSkillsMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    setActiveSection("skills");
    if (!hoverDarkEnabled || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const targetIsDark = true;
    setSkillsRipple({ x, y, isDark: targetIsDark, key: Date.now() });
    setIsSkillsHovered(true);
  };

  const handleSkillsMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (!hoverDarkEnabled || !isSkillsHovered) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const targetIsDark = false;
    setSkillsRipple({ x, y, isDark: targetIsDark, key: Date.now() });
    setIsSkillsHovered(false);
  };

  const handleCertMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    setActiveSection("certifications");
    if (!hoverDarkEnabled || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const targetIsDark = true;
    setCertRipple({ x, y, isDark: targetIsDark, key: Date.now() });
    setIsCertHovered(true);
  };

  const handleCertMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (!hoverDarkEnabled || !isCertHovered) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const targetIsDark = false;
    setCertRipple({ x, y, isDark: targetIsDark, key: Date.now() });
    setIsCertHovered(false);
  };

  // Clear hover states and ripple layers when the optional effect is toggled.
  useEffect(() => {
    setIsEduHovered(false);
    setEduRipple(null);
    setIsSkillsHovered(false);
    setSkillsRipple(null);
    setIsCertHovered(false);
    setCertRipple(null);
  }, [hoverDarkEnabled]);

  useEffect(() => {
    const sections = ["home", "about", "projects", "education", "skills", "certifications", "contact"];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    // Ignore preferences saved by older versions of the portfolio.
    document.documentElement.classList.remove("dark-mode");
  }, []);

  const toggleHoverDark = () => {
    setHoverDarkEnabled((previous) => !previous);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <main>
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand-orbit" href="#home" aria-label="Home" onClick={closeMobileMenu}>
          <img src="/assets/earthspin.gif" alt="" />
        </a>
        <div className="nav-links desktop-nav">
          <a href="#home" className={activeSection === "home" ? "nav-active" : ""}>Home</a>
          <a href="#about" className={activeSection === "about" ? "nav-active" : ""}>About</a>
          <a href="#projects" className={activeSection === "projects" ? "nav-active" : ""}>Projects</a>
          <a href="#education" className={activeSection === "education" ? "nav-active" : ""}>Education</a>
          <a href="#skills" className={activeSection === "skills" ? "nav-active" : ""}>Skills</a>
          <a href="#certifications" className={activeSection === "certifications" ? "nav-active" : ""}>Certifications</a>
          <a href="#contact" className={activeSection === "contact" ? "nav-active" : ""}>Contact</a>
        </div>
        <div className="topbar-actions">
          <button
            type="button"
            className="availability"
            onClick={toggleHoverDark}
            aria-label="Toggle section hover effect"
            aria-pressed={hoverDarkEnabled}
          >
            // ANUJ.DUBEY( )
          </button>
          <button
            className="mobile-menu-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMobileMenu}>
          <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <span>MENU</span>
              <button onClick={closeMobileMenu} aria-label="Close menu">✕</button>
            </div>
            <nav className="mobile-menu-links">
              <a href="#home" onClick={closeMobileMenu}>00 // HOME</a>
              <a href="#about" onClick={closeMobileMenu}>01 // ABOUT</a>
              <a href="#projects" onClick={closeMobileMenu}>02 // PROJECTS</a>
              <a href="#education" onClick={closeMobileMenu}>03 // EDUCATION</a>
              <a href="#skills" onClick={closeMobileMenu}>04 // SKILLS</a>
              <a href="#certifications" onClick={closeMobileMenu}>05 // CERTIFICATIONS</a>
              <a href="#contact" onClick={closeMobileMenu}>06 // CONTACT</a>
              <a
                href="/assets/Anuj_Dubey_Resume.pdf"
                download="Anuj_Dubey_Resume.pdf"
                onClick={closeMobileMenu}
                className="mobile-resume-btn"
              >
                RESUME ↗
              </a>
            </nav>
          </div>
        </div>
      )}

      <section className="hero page-section" id="home" onMouseEnter={() => setActiveSection("home")}>
        <div className="hero-copy">
          <div className="hero-title">
            <img src="/assets/Hello People, Anuj Here.png" alt="Hello PEOPLE ANUJ HERE" className="hero-title-img" fetchPriority="high" decoding="async" />
          </div>
          <p className="intro">
            I’m a full-stack developer based in Mumbai who designs, builds and ships web applications, developer tools and AI-powered products.
          </p>
          <div className="social-row">
            <a
              href="https://linkedin.com/in/anuj-dubey"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <Arrow />
            </a>
            <a
              href="https://github.com/AnujDubeyy"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <Arrow />
            </a>
            <a
              href="https://behance.net/anujdubey9"
              target="_blank"
              rel="noreferrer"
            >
              Behance <Arrow />
            </a>
            <a href="https://www.blogger.com/profile/11978032470831361568" target="_blank" rel="noreferrer">Blogs <Arrow /></a>
            <a href="https://www.instagram.com/ajwain_dubey/" target="_blank" rel="noreferrer">Instagram <Arrow /></a>

            <a
              href="/assets/Anuj_Dubey_Resume.pdf"
              download="Anuj_Dubey_Resume.pdf"
            >
              Resume <Arrow />
            </a>
          </div>
        </div>

        <div className="hero-portrait">
          <div className="corner corner-tl" />
          <div className="corner corner-tr" />
          <div className="corner corner-bl" />
          <div className="corner corner-br" />
          <img
            src="/assets/anuj-halftone.jpeg"
            alt="Halftone portrait of Anuj Dubey" fetchPriority="high" decoding="async"
          />
          <div className="portrait-sticker">
            In LARPest days,
            <br />
            In NICHest Night,
            <br />
            No media escapes my sight.
            <br />

            Beware the larper’s might!
          </div>
        </div>

        <aside className="hero-aside">
          <strong>MUMBAI</strong>
          <div className="wire-globe" aria-hidden="true">
            <span />
          </div>
          <p>
            CODING
            <br />
            UNTIL
            <br />
            TOKENS
            <br />
            RESIST
          </p>
          <a
            className="stamp"
            href="https://open.spotify.com/album/4LH4d3cOWNNsVw41Gqt2kv"
            target="_blank"
            rel="noopener noreferrer"
            title="The Dark Side of the Moon - Pink Floyd"
            aria-label="Listen to The Dark Side of the Moon on Spotify"
          >
            <img src="/assets/darksideofthemoon.png" alt="Dark Side of the Moon - Pink Floyd" loading="lazy" decoding="async" />
          </a>
          <p>
            EST.
            <br />
            2005
          </p>
        </aside>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          <span>I USE LINUX BTW</span>
          <b>+</b>
          <span>A FREE THINKER MADE TO RAGEBAIT TWO POLAR OPPOSITE GROUPS ON THE INTERNET</span>
          <b>+</b>
          <span>I USE LINUX BTW</span>
          <b>+</b>
          <span>A FREE THINKER MADE TO RAGEBAIT TWO POLAR OPPOSITE GROUPS ON THE INTERNET</span>
          <b>+</b>
          <span>I USE LINUX BTW</span>
          <b>+</b>
          <span>A FREE THINKER MADE TO RAGEBAIT TWO POLAR OPPOSITE GROUPS ON THE INTERNET</span>
          <b>+</b>
          <span>I USE LINUX BTW</span>
          <b>+</b>
          <span>A FREE THINKER MADE TO RAGEBAIT TWO POLAR OPPOSITE GROUPS ON THE INTERNET</span>
          <b>+</b>
        </div>
      </div>

      <section className="about page-section" id="about" onMouseEnter={() => setActiveSection("about")}>
        <div className="section-heading about-heading">
          <SectionNumber>01</SectionNumber>
          <div className="heading-highlight highlight-cyan">
            <h2>
              ABOUT ME
            </h2>
          </div>
        </div>
        <div className="about-copy">
          <p>
            I’m Anuj Dubey, a 3rd-year Information Technology student at SIES
            Graduate School of Technology, Mumbai. I’m a full-stack developer who enjoys
            designing, building and shipping Projects — from web applications to
            AI-powered tools.
          </p>
          <p>
            I’m curious about technology, design, automation, and how things work under the
            hood. I’m constantly exploring new ideas, experimenting with new technologies, and
            turning what I learn into things I can actually build.
          </p>
        </div>
        <div className="about-eye">
          <p>

            <br />

            <br />

            <br />
          </p>
        </div>
      </section>

      <section className="projects page-section" id="projects" onMouseEnter={() => setActiveSection("projects")}>
        <div className="projects-heading">
          <div className="section-heading">
            <SectionNumber>02</SectionNumber>
            <div className="heading-highlight">
              <h2>PROJECTS</h2>
            </div>
            <p className="pink-tape">THINGS I’VE BUILT</p>
          </div>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </section>

      <GitHubActivity />
      <div className="split-row">
        <section
          className={`education page-section ${eduIsDark ? "section-dark-theme" : "section-light-theme"}`}
          id="education"
          onMouseEnter={handleEduMouseEnter}
          onMouseLeave={handleEduMouseLeave}
        >
          {eduRipple && (
            <div
              key={eduRipple.key}
              className={`radial-ripple-overlay ${
                eduRipple.isDark ? "ripple-dark" : "ripple-light"
              }`}
              style={
                {
                  "--ripple-x": `${eduRipple.x}px`,
                  "--ripple-y": `${eduRipple.y}px`,
                } as React.CSSProperties
              }
            />
          )}
          <div className="section-heading inline-heading">
            <div>
              <SectionNumber>03</SectionNumber>
              <h2 className="blue-swipe">EDUCATION</h2>
            </div>
            <span className="plus-box">+</span>
          </div>
          <div className="education-layout">
            <div className="book-stack" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="education-list">
              <article>
                <h3>
                  SIES Graduate School
                  <br />
                  Of Technology, Mumbai
                </h3>
                <p>Bachelor of Information Technology</p>
                <p>CGPA — 8.59</p>
                <p>July 2024 – July 2028</p>
              </article>
              <article>
                <h3>
                  Ryan International School,
                  <br />
                  Mumbai
                </h3>
                <p>Secondary (89.9%)</p>
                <p>Higher Secondary (74.8%)</p>
                <p>July 2022 – May 2024</p>
              </article>
              <span className="pink-note">
                FORMAL EDUCATION
                <br />
                TYPE SHIT
              </span>
            </div>
          </div>
        </section>

        <section
          className={`skills page-section ${skillsIsDark ? "section-dark-theme" : "section-light-theme"}`}
          id="skills"
          onMouseEnter={handleSkillsMouseEnter}
          onMouseLeave={handleSkillsMouseLeave}
        >
          {skillsRipple && (
            <div
              key={skillsRipple.key}
              className={`radial-ripple-overlay ${
                skillsRipple.isDark ? "ripple-dark" : "ripple-light"
              }`}
              style={
                {
                  "--ripple-x": `${skillsRipple.x}px`,
                  "--ripple-y": `${skillsRipple.y}px`,
                } as React.CSSProperties
              }
            />
          )}
          <div className="section-heading inline-heading">
            <div>
              <SectionNumber>04</SectionNumber>
              <div className="heading-highlight highlight-pink">
                <h2>SKILLS</h2>
              </div>
            </div>
            <span className="plus-box">+</span>
          </div>
          <dl>
            {skills.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="skills-stamp">
            <LanternMark className="lantern-skills" />

            <strong>
              TOOLS
              <br />
              I USE
            </strong>
          </div>
        </section>
      </div>

      <section
        className={`certifications page-section ${certIsDark ? "section-dark-theme" : "section-light-theme"}`}
        id="certifications"
        onMouseEnter={handleCertMouseEnter}
        onMouseLeave={handleCertMouseLeave}
      >
        {certRipple && (
          <div
            key={certRipple.key}
            className={`radial-ripple-overlay ${
              certRipple.isDark ? "ripple-dark" : "ripple-light"
            }`}
            style={
              {
                "--ripple-x": `${certRipple.x}px`,
                "--ripple-y": `${certRipple.y}px`,
              } as React.CSSProperties
            }
          />
        )}
        <div className="section-heading inline-heading">
          <div>
            <SectionNumber>05</SectionNumber>
            <div className="heading-highlight highlight-purple">
              <h2>CERTIFICATIONS</h2>
            </div>
          </div>
          <span className="plus-box">+</span>
        </div>
        <div className="cert-content">
          <article className="certificate">
            <span>◎ DeepLearning.AI</span>
            <h3>
              Supervised Machine Learning:
              <br />
              Regression and Classification
            </h3>
            <p>Coursera, DeepLearning.AI &nbsp; | &nbsp; 2025</p>
            <p>
              · Completed Andrew Ng’s foundational ML course covering supervised
              learning, linear and logistic regression, and classification
              algorithms.
            </p>
            <a href="#contact" aria-label="View certification">
              ↗
            </a>
          </article>
          {awsBadges.map(badge => (
            <article className="certificate aws-certificate" key={badge.title}>
              <img src={badge.image} alt={badge.title + " training badge"} loading="lazy" decoding="async" width="110" height="110" />
              <div><span>◎ AWS Academy / Training Badge</span><h3>{badge.title}</h3><p>{badge.description}</p>
                <a className="credential-link" href={badge.link} target="_blank" rel="noreferrer">View credential ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" onMouseEnter={() => setActiveSection("contact")}>
        <div className="footer-main">
          <h2>
            LET’S
            <br />
            BUILD
            <br />
            SOMETHING
            <br />
            <span>COOL.</span>
          </h2>
          <a className="contact-card" href="mailto:i.anujdubey@gmail.com">
            <span>i.anujdubey@gmail.com</span>
            <span>Mumbai, India</span>
            <b>↗</b>
          </a>
          <div className="footer-portrait">
            <img src="/assets/anuj-halftone.jpeg" alt="Anuj Dubey" loading="lazy" decoding="async" />
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <div className="footer-socials">
              <a
                href="https://linkedin.com/in/anuj-dubey"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                in
              </a>
              <a
                href="https://github.com/AnujDubeyy"
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                gh
              </a>
              <a
                href="https://behance.net/anujdubey9"
                aria-label="Behance"
                target="_blank"
                rel="noreferrer"
              >
                be
              </a>
              <a href="https://www.blogger.com/profile/11978032470831361568" aria-label="Blogs" target="_blank" rel="noreferrer">bl</a>
              <a href="https://www.instagram.com/ajwain_dubey/" aria-label="Instagram" target="_blank" rel="noreferrer">ig</a>
              <a
                href="mailto:i.anujdubey@gmail.com"
                aria-label="Email"
              >
                @
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Anuj Dubey. All rights reserved.</span>
          <span className="footer-linux">I USE LINUX BTW <i aria-hidden="true" /></span>
        </div>
        <div className="footer-lantern" aria-hidden="true"><LanternMark /></div>
        <FooterSignature />
      </footer>
    </main>
  );
}