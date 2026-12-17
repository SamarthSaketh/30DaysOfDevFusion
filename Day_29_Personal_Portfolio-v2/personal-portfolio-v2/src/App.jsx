import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useForm } from "@formspree/react";
import { apps, projects, jobs, skills, education, certs } from "./data";
import { FiEye, FiSun, FiMoon, FiSearch, FiX, FiHash, FiSmartphone, FiFolder, FiExternalLink, FiCornerDownLeft } from "react-icons/fi";
import profileImg from "./assets/profile-sm.jpg";
import "./App.css";

const GITHUB = "https://github.com/SamarthSaketh";
const LINKEDIN = "https://www.linkedin.com/in/vuppaladhadium-sai-samarth-saketh-036679201/";
const EMAIL = "samarthsaketh@outlook.com";
const nav = ["Apps", "Work", "Projects", "Stack", "About", "Contact"];
const iconsA = ["react", "csharp", "dotnet", "javascript", "nodejs", "python", "mongodb", "git"];
const iconsB = ["mysql", "django", "html", "css", "bootstrap", "postman", "vscode", "visualstudio"];
const stats = [["5", "Android apps"], ["10+", "Web projects"], ["3", "Internships"], ["1+", "Years at eMudhra"]];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useScroll() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const bar = document.getElementById("bar");
    const on = () => {
      const h = document.documentElement;
      bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
      document.documentElement.style.setProperty("--sy", h.scrollTop);
      const tl = document.querySelector(".timeline");
      if (tl) {
        const r = tl.getBoundingClientRect();
        tl.style.setProperty("--p", Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height)));
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach((n) => { const el = document.getElementById(n.toLowerCase()); el && io.observe(el); });
    return () => { window.removeEventListener("scroll", on); io.disconnect(); };
  }, []);
  return active;
}

function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "dark");
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.theme = next; } catch { /* storage blocked */ }
    setTheme(next);
  };
  const toLight = theme === "dark";
  return (
    <button className="tbtn" onClick={flip} aria-label={toLight ? "Switch to light theme" : "Switch to dark theme"}>
      {toLight ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
}

const kindIcon = { Section: FiHash, "Android app": FiSmartphone, Project: FiFolder };

function Palette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const inp = useRef(null);
  const items = useMemo(() => [
    ...nav.map((n) => ({ label: n, hint: "Section", href: `#${n.toLowerCase()}` })),
    ...apps.map((a, i) => ({ label: a.name, hint: "Android app", href: `#app-${i}` })),
    ...projects.map((p) => ({ label: p.title, hint: "Project", href: "#projects" })),
    { label: "View resume", hint: "Open PDF", href: "/resume.pdf", ext: true },
    { label: "GitHub", hint: "Link", href: GITHUB, ext: true },
    { label: "LinkedIn", hint: "Link", href: LINKEDIN, ext: true },
    { label: "Email me", hint: "Link", href: `mailto:${EMAIL}` },
  ], []);
  const res = items.filter((x) => x.label.toLowerCase().includes(q.toLowerCase())).slice(0, 30);
  useEffect(() => {
    const k = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => inp.current?.focus(), 0); } }, [open]);
  const listRef = useRef(null);
  useEffect(() => { listRef.current?.querySelector("button.on")?.scrollIntoView({ block: "nearest" }); }, [i, q, open]);
  const go = (x) => {
    setOpen(false);
    if (x.ext) window.open(x.href, "_blank", "noopener");
    else window.location.href = x.href;
  };
  const key = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((v) => Math.min(v + 1, res.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setI((v) => Math.max(v - 1, 0)); }
    if (e.key === "Enter" && res[i]) go(res[i]);
  };
  return (
    <>
      <button className="kbtn" onClick={() => setOpen(true)} aria-label="Open command menu"><kbd>Ctrl</kbd><kbd>K</kbd></button>
      {open && createPortal(
        <div className="pal-bg" onMouseDown={() => setOpen(false)}>
          <div className="pal" role="dialog" aria-modal="true" aria-label="Command menu" onMouseDown={(e) => e.stopPropagation()}>
            <div className="pal-top">
              <FiSearch aria-hidden="true" />
              <input ref={inp} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={key} placeholder="Jump to an app, project or section" aria-label="Search" />
              <button className="pal-x" onClick={() => setOpen(false)} aria-label="Close command menu"><FiX size={16} /><kbd>Esc</kbd></button>
            </div>
            <ul ref={listRef}>
              {res.map((x, n) => {
                const Ic = kindIcon[x.hint] || FiExternalLink;
                return (
                  <li key={x.label + x.hint}><button className={n === i ? "on" : ""} onMouseEnter={() => setI(n)} onClick={() => go(x)}>
                    <i aria-hidden="true"><Ic size={15} /></i><span>{x.label}</span><small>{x.hint}</small>
                  </button></li>
                );
              })}
              {!res.length && <li className="none">No match for "{q}". Try an app or project name.</li>}
            </ul>
            <div className="pal-foot" aria-hidden="true">
              <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd><FiCornerDownLeft size={11} /></kbd> Open</span><span><kbd>Esc</kbd> Close</span>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

function Phone({ sel, setSel }) {
  const ref = useRef(null);
  const a = apps[sel];
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${x * 14}deg`);
    ref.current.style.setProperty("--rx", `${-y * 10}deg`);
  };
  const leave = () => { ref.current.style.setProperty("--ry", "-8deg"); ref.current.style.setProperty("--rx", "3deg"); };
  return (
    <div className="stage" onPointerMove={move} onPointerLeave={leave}>
      <div className="phone" ref={ref} role="group" aria-label="My Android apps">
        <div className="notch" />
        <div className="screen">
          <p className="clock">9:41</p>
          <ul className="grid">
            {apps.map((p, i) => (
              <li key={p.name}>
                <button className={`ico${i === sel ? " on" : ""}`} onClick={() => setSel(i)} aria-pressed={i === sel} aria-label={p.name}>
                  <img src={p.logo} alt="" />
                  <span>{p.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="widget" aria-live="polite" key={a.name}>
            <div className="w-top"><img src={a.logo} alt="" /><div><b>{a.name}</b><small>{a.status}</small></div></div>
            <p>{a.desc}</p>
            <p className="chips">{a.tech.map((t) => <span key={t}>{t}</span>)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const [sel, setSel] = useState(0);
  return (
    <header className="hero" id="top">
      <div className="mesh" aria-hidden="true" />
      <div className="hero-in">
        <div className="hero-copy">
          <p className="tag"><img src={profileImg} alt="" /> Samarth Saketh · Junior Software Developer, eMudhra</p>
          <p className="avail"><i aria-hidden="true" />Available for roles</p>
          <h1>I build <em>web and mobile</em> software, end to end.</h1>
          <p className="lead">Full stack developer working across .NET, React, Node.js and Python, plus five Android apps I built for my own use. At eMudhra I build C#, Blazor and Web API products for digital trust.</p>
          <div className="actions">
            <a className="btn solid" href="#projects">See my work</a>
            <a className="btn" href="/resume.pdf" download="Samarth_Saketh_Resume.pdf">Download resume</a>
            <a className="btn icon" href="/resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="View resume" title="View resume"><FiEye size={20} /></a>
          </div>
          <dl className="stats">{stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>
        </div>
        <Phone sel={sel} setSel={setSel} />
      </div>
    </header>
  );
}

function Story() {
  const [active, setActive] = useState(0);
  const ol = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(+e.target.dataset.i)),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    ol.current.querySelectorAll("li").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="sec" id="apps">
      <h2 className="rv">Android apps I've built</h2>
      <p className="sub rv">Built for my own daily use, not published on the Play Store. Repositories are private on GitHub; source and demos are available on request.</p>
      <div className="story">
        <ol className="steps" ref={ol}>
          {apps.map((a, i) => (
            <li key={a.name} id={`app-${i}`} data-i={i} className={i === active ? "on" : undefined}>
              <div className="card" onPointerMove={spot}>
                <img src={a.logo} alt={`${a.name} logo`} loading="lazy" />
                <h3>{a.name}</h3>
                <span className="pill">{a.status}</span>
                <p>{a.desc}</p>
                <p className="chips">{a.tech.map((t) => <span key={t}>{t}</span>)}</p>
                {a.url && <a className="visit" href={a.url} target="_blank" rel="noopener noreferrer">Visit {a.name} site</a>}
              </div>
            </li>
          ))}
        </ol>
        <div className="story-phone">
          <div className="phone" role="img" aria-label={`${apps[active].name} app`}>
            <div className="notch" />
            <div className="screen splash" key={active}>
              <img src={apps[active].logo} alt="" />
              <b>{apps[active].name}</b>
              <small>{apps[active].status}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="sec" id="work">
      <h2 className="rv">Where I've worked</h2>
      <ol className="timeline">
        {jobs.map((j, i) => (
          <li key={j.title + j.date} className={`rv${j.current ? " now" : ""}`} style={{ "--d": `${i * 80}ms` }}>
            <span className="dot" aria-hidden="true" />
            <p className="when">{j.date} · {j.mode}{j.current && <span className="now-pill">Current role</span>}</p>
            <h3>{j.title}</h3>
            <p className="where">{j.company}</p>
            <p>{j.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function CaseStudy({ p, dialogRef, onClose }) {
  return (
    <dialog ref={dialogRef} className="cs" aria-labelledby="cs-title" onClose={onClose} onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}>
      {p && (
        <article>
          <header className="cs-head">
            <button className="cs-x" onClick={() => dialogRef.current.close()} aria-label="Close case study">×</button>
            <p className="cs-kind">Case study · {p.source}</p>
            <h2 id="cs-title">{p.title}</h2>
            <p className="cs-lead">{p.description}</p>
          </header>
          <div className="cs-body">
            <div className="cs-main">
              <section><h3>What I built</h3><p>{p.details}</p></section>
              <section className="cs-quote"><h3>What I learned</h3><blockquote>{p.learned}</blockquote></section>
            </div>
            <aside className="cs-side">
              <h3>Stack</h3>
              <p className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</p>
              <h3>Source</h3>
              {p.link ? <a className="cs-link" href={p.link} target="_blank" rel="noopener noreferrer">View on GitHub</a> : <p className="cs-muted">Private repository</p>}
            </aside>
          </div>
        </article>
      )}
    </dialog>
  );
}

function Projects() {
  const tabs = ["All", "Personal", "University", "Bharat Intern", "Exposys Data Labs"];
  const [tab, setTab] = useState("All");
  const [open, setOpen] = useState(null);
  const [cs, setCs] = useState(null);
  const dlg = useRef(null);
  const trigger = useRef(null);
  const openCs = (e, p) => { trigger.current = e.currentTarget; setCs(p); setTimeout(() => dlg.current.showModal(), 0); };
  const closeCs = () => { setCs(null); trigger.current?.focus(); };
  const list = projects.filter((p) => tab === "All" || p.source === tab);
  return (
    <section className="sec" id="projects">
      <h2 className="rv">Projects</h2>
      <div className="tabs rv" role="tablist">
        {tabs.map((t) => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => { setTab(t); setOpen(null); }}>{t}</button>)}
      </div>
      <ul className="proj">
        {list.map((p) => (
          <li key={p.title} className="card" onPointerMove={spot}>
            <p className="when">{p.source}</p>
            <h3>{p.title}</h3>
            <p>{open === p.title ? p.details : p.description}</p>
            <p className="chips">{p.tech.slice(0, 6).map((t) => <span key={t}>{t}</span>)}</p>
            <div className="p-act">
              <button onClick={() => setOpen(open === p.title ? null : p.title)} aria-expanded={open === p.title}>{open === p.title ? "Less" : "More"}</button>
              {p.learned && <button onClick={(e) => openCs(e, p)} aria-haspopup="dialog">Case study</button>}
              {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">GitHub</a>}
            </div>
          </li>
        ))}
      </ul>
      <CaseStudy p={cs} dialogRef={dlg} onClose={closeCs} />
    </section>
  );
}

function Stack() {
  const row = (names, rev) => (
    <div className={`marq${rev ? " rev" : ""}`} aria-hidden="true">
      <div>{[...names, ...names].map((n, i) => <span className="tile" key={n + i}><img src={`/icons/${n}.svg`} alt="" /></span>)}</div>
    </div>
  );
  return (
    <section className="sec" id="stack">
      <h2 className="rv">Tools I work with</h2>
      {row(iconsA)}{row(iconsB, true)}
      <dl className="skills rv">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(" · ")}</dd></div>)}</dl>
    </section>
  );
}

function About() {
  return (
    <section className="sec two" id="about">
      <div className="rv">
        <img className="portrait" src={profileImg} alt="Samarth Saketh" loading="lazy" />
        <h2>About</h2>
        <p className="lead">I'm Vuppaladhadium Sai Samarth Saketh, from Kadapa, Andhra Pradesh. I learn new tools by shipping projects with them, and I like seeing an app run on a real phone.</p>
        <h3 className="h3">Education</h3>
        <ul className="plain">{education.map((e) => <li key={e.degree}><b>{e.degree}</b><span>{e.where} · {e.year} · {e.grade}</span></li>)}</ul>
      </div>
      <div className="rv">
        <h3 className="h3 first">Certifications</h3>
        <ul className="certs">{certs.map(([t, i, f]) => <li key={t}><a href={f} target="_blank" rel="noopener noreferrer"><b>{t}</b><span>{i}</span></a></li>)}</ul>
      </div>
    </section>
  );
}

function Contact() {
  const [state, submit] = useForm("mldwavww");
  return (
    <section className="sec contact" id="contact">
      <h2 className="rv">Let's build something.</h2>
      <a className="big-mail rv" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <p className="links rv">
        <a href="tel:+917207300329">+91 72073 00329</a>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        {/* <a href="https://leetcode.com/SamarthSaketh" target="_blank" rel="noopener noreferrer">LeetCode</a> */}
      </p>
      {state.succeeded ? <p className="ok" role="status">Message sent. Thank you.</p> : (
        <form onSubmit={submit} className="rv">
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input type="email" name="email" required autoComplete="email" /></label>
          <label className="full">Message<textarea name="message" rows={4} required /></label>
          <button className="btn solid" disabled={state.submitting}>{state.submitting ? "Sending" : "Send message"}</button>
          {state.errors?.length > 0 && <p className="err" role="alert">Could not send. Check the fields and try again.</p>}
        </form>
      )}
    </section>
  );
}

export default function App() {
  useReveal();
  const active = useScroll();
  return (
    <>
      <div id="bar" className="bar" aria-hidden="true" />
      <a className="skip" href="#apps">Skip to content</a>
      <nav className="nav" aria-label="Main">
        <a href="#top" className="brand">SS<i>.</i></a>
        <ul>{nav.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`} aria-current={active === n.toLowerCase() ? "true" : undefined}>{n}</a></li>)}</ul>
        <Palette />
        <ThemeToggle />
      </nav>
      <Hero />
      <main><Story /><Work /><Projects /><Stack /><About /><Contact /></main>
      <footer className="foot">© {new Date().getFullYear()} Samarth Saketh</footer>
    </>
  );
}
