import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import AnimatedText from "./components/AnimatedText";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Code2, Layers3, Menu, X,
  Send, ExternalLink, Sparkles, Globe2, Bot, Plus, Pencil, Trash2, LogOut,
  LockKeyhole, LayoutDashboard, Eye, EyeOff, Check, BriefcaseBusiness
} from "lucide-react";
import "./index.css";

const TELEGRAM = "https://t.me/Stranger_Vibe";
const STORAGE_KEY = "my-portfolio-projects-v1";
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");
const api = axios.create({ baseURL: `${API_URL}/api`, withCredentials: true });
const starterProjects = [
  { id: "playzone", name: "PlayZone", type: "Website", category: "Full Stack Platform", description: "O'yinlar va gaming hamjamiyati uchun zamonaviy platforma.", tech: ["React", "NestJS", "Prisma"], demo: "", github: "", image: "", published: true },
  { id: "lumiere", name: "Lumiere Restaurant", type: "Website", category: "Restaurant & E-commerce", description: "Buyurtma, menyu va bron qilish imkoniyatlariga ega restoran platformasi.", tech: ["React", "Express", "Prisma"], demo: "", github: "", image: "", published: true },
  { id: "smart-bot", name: "Telegram Bot", type: "Telegram bot", category: "Automation", description: "Telegram orqali foydalanuvchilarga qulay xizmat ko'rsatadigan bot.", tech: ["Node.js", "Telegraf"], demo: "", github: "", image: "", published: true },
];

const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "NestJS", "PostgreSQL", "Prisma", "Git", "GitHub"];
const rise = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: .09 } } };

function useProjects() {
  const [projects, setProjects] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || starterProjects; }
    catch { return starterProjects; }
  });
  useEffect(() => {
    let active = true;
    api.get("/projects")
      .then(({ data }) => {
        if (active) setProjects(data);
      })
      .catch(() => { });
    return () => { active = false; };
  }, []);
  return [projects, setProjects];
}


function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
    />
  );
}


function AmbientEffects() {
  const [pointer, setPointer] = useState({ x: -500, y: -500 });
  useEffect(() => {
    const move = (event) => setPointer({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <>
    <div className="cursor-glow" style={{ transform: `translate3d(${pointer.x - 180}px, ${pointer.y - 180}px, 0)` }} />
    <div className="ambient-particles" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => (
        <i key={index} style={{
          left: `${(index * 41 + 7) % 100}%`,
          top: `${(index * 67 + 13) % 100}%`,
          animationDelay: `${(index % 8) * -0.7}s`,
          animationDuration: `${7 + (index % 6)}s`
        }} />
      ))}
    </div>
  </>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Home", "#home"], ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]];
  return <header className="nav-wrap">
    <nav className="navbar glass">
      <a className="logo" href="#home">M<span>.</span>Y</a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Open menu">{open ? <X /> : <Menu />}</button>
      <div className={`nav-links ${open ? "show" : ""}`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
      <a className="nav-cta" href={TELEGRAM} target="_blank" rel="noreferrer">Let's Talk <ArrowUpRight size={15} /></a>
    </nav>
  </header>;
}

function CodeVisual() {
  return <motion.div className="hero-art" initial={{ opacity: 0, scale: .86, rotate: 5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .25 }}>
    <div className="orbit orbit-a" /><div className="orbit orbit-b" />
    <motion.div className="code-window glass" animate={{ y: [0, -12, 0], rotate: [-2, 0, -2] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
      <div className="window-head"><span className="window-mark"><Code2 size={17} /></span><span>developer.js</span><span className="window-dots">•••</span></div>
      <div className="code-lines">
        <p><i>const</i> developer = {"{"}</p>
        <p className="indent">name: <b>"MuhammadYusuf"</b>,</p>
        <p className="indent">role: <b>"Full Stack Developer"</b>,</p>
        <p className="indent">passion: <b>"Building ideas"</b>,</p>
        <p className="indent">creative: <em>true</em></p>
        <p>{"}"}</p>
        <p className="export-line"><i>export default</i> developer;</p>
      </div>
      <div className="window-foot"><Sparkles size={14} /> Turning ideas into reality</div>
    </motion.div>
    <motion.div className="float-chip chip-react" animate={{ y: [0, -13, 0] }} transition={{ duration: 4, repeat: Infinity }}><span>✳</span></motion.div>
    <motion.div className="float-chip chip-code" animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity }}><Code2 /></motion.div>
    <motion.div className="float-chip chip-layer" animate={{ y: [0, -10, 0] }} transition={{ duration: 4.5, repeat: Infinity }}><Layers3 /></motion.div>
    <div className="art-glow" />
  </motion.div>;
}

function SectionTitle({ number, eyebrow, title, accent }) {
  return <motion.div className="section-title" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .35 }}>
    <span>{number} / {eyebrow}</span><h2>{title} <em>{accent}</em></h2>
  </motion.div>;
}

function ProjectCard({ project, index }) {
  const Icon = project.type === "Telegram bot" ? Bot : project.type === "Website" ? Globe2 : BriefcaseBusiness;
  return <motion.article className="project-card glass" variants={rise} whileHover={{ y: -9, transition: { duration: .25 } }}>
    <div className="project-cover">
      {project.image ? <img src={project.image} alt={project.name} onError={e => e.currentTarget.style.display = "none"} /> : <div className="cover-pattern"><Icon size={42} /><span>0{index + 1}</span></div>}
      <span className="project-type">{project.type}</span>
      <div className="cover-glow" />
    </div>
    <div className="project-body">
      <div className="project-category">{project.category || "Personal project"}</div>
      <h3>{project.name}</h3><p>{project.description}</p>
      <div className="project-tech">{(project.tech || []).map(t => <span key={t}>{t}</span>)}</div>
      <div className="project-actions">
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={15} /></a>}
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={15} /></a>}
        {!project.demo && !project.github && <span className="coming-soon">Details coming soon</span>}
      </div>
    </div>
  </motion.article>;
}

function Home({ projects }) {
  const publicProjects = projects.filter(p => p.published);
  return <>
    <Header />
    <main>
      <section className="hero section-shell" id="home">
        <motion.div className="hero-copy" variants={stagger} initial="hidden" animate="visible">
          <motion.div className="availability glass" variants={rise}><span /> Available for opportunities</motion.div>
          <motion.p className="eyebrow" variants={rise}>HELLO, I'M</motion.p>
          <motion.h1 variants={rise}>Muhammad<span>Yusuf</span></motion.h1>
          <motion.div variants={rise} className="hero-role">
            <AnimatedText />
          </motion.div>
          <motion.p className="hero-description" variants={rise}>Zamonaviy web ilovalar, kuchli backend tizimlar va foydalanuvchilar uchun qulay interfeyslar yarataman.</motion.p>
          <motion.div className="hero-buttons" variants={rise}>
            <a className="button-primary" href="#projects">My Projects <ArrowUpRight size={17} /></a>
            <a className="button-ghost" href={TELEGRAM} target="_blank" rel="noreferrer"><Send size={16} /> Contact Me</a>
          </motion.div>
          <motion.div className="social-row" variants={rise}>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} /></a>
            <a href={TELEGRAM} target="_blank" rel="noreferrer">Telegram <ArrowUpRight size={12} /></a>
          </motion.div>
        </motion.div>
        <CodeVisual />
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          <span>
            DESIGN ✦ DEVELOP ✦ CREATE ✦ INNOVATE ✦
            FULL STACK ✦ CREATIVE CODE ✦
          </span>

          <span aria-hidden="true">
            DESIGN ✦ DEVELOP ✦ CREATE ✦ INNOVATE ✦
            FULL STACK ✦ CREATIVE CODE ✦
          </span>
        </div>
      </div>

      <section className="section-shell content-section" id="about">
        <SectionTitle number="01" eyebrow="ABOUT ME" title="Who am" accent="I?" />
        <motion.div className="about-panel glass" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="about-icon"><Code2 size={30} /></div>
          <div><h3>I'm MuhammadYusuf</h3><p>Men Full Stack dasturchiman. Frontend va backend texnologiyalari yordamida zamonaviy, tezkor va qulay web platformalar yaratishga qiziqaman. Har bir loyihada yangi bilim va tajriba orttiraman.</p></div>
          <div className="about-stamp"><Sparkles size={20} /><span>Always learning<br />Always building</span></div>
        </motion.div>
      </section>

      <section className="section-shell content-section" id="skills">
        <SectionTitle number="02" eyebrow="MY SKILLS" title="Technologies I" accent="use" />
        <motion.div className="skills-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }}>
          {skills.map((skill, i) => <motion.div className="skill-card glass" variants={rise} whileHover={{ y: -5, borderColor: "rgba(167,139,250,.65)" }} key={skill}><span>{String(i + 1).padStart(2, "0")}</span><h3>{skill}</h3><div className="skill-line"><i style={{ width: `${58 + (i % 4) * 9}%` }} /></div></motion.div>)}
        </motion.div>
      </section>

      <section className="section-shell content-section" id="projects">
        <div className="project-heading-row"><SectionTitle number="03" eyebrow="SELECTED WORK" title="Featured" accent="Projects" /><span className="project-count">{String(publicProjects.length).padStart(2, "0")} PROJECTS</span></div>
        {publicProjects.length ? <motion.div className="projects-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .12 }}>{publicProjects.map((p, i) => <ProjectCard project={p} index={i} key={p.id} />)}</motion.div> : <p className="empty-projects">Hozircha loyihalar joylanmagan.</p>}
      </section>

      <section className="section-shell content-section contact-section" id="contact">
        <motion.div className="contact-panel glass" initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="contact-orb" />
          <span className="contact-eyebrow">04 / GET IN TOUCH</span>
          <h2>Have an idea?<br /><em>Let's build it together.</em></h2>
          <p>Yangi loyiha yoki hamkorlik bo'yicha taklifingiz bormi? Telegram orqali men bilan bog'laning.</p>
          <a className="button-primary" href={TELEGRAM} target="_blank" rel="noreferrer"><Send size={17} /> @Stranger_Vibe <ArrowUpRight size={16} /></a>
        </motion.div>
      </section>
    </main>
    <footer className="footer section-shell"><a className="logo" href="#home">M<span>.</span>Y</a><p>© {new Date().getFullYear()} MuhammadYusuf. Built with passion.</p><div className="footer-links"><Link to="/admin" className="admin-entry">Admin panel</Link><a href="#home">Back to top ↑</a></div></footer>
  </>;
}


function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/login", { username, password });
      onLogin();
    } catch (err) {
      setError(err.response?.data?.message || "Kirishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-screen">
      <form className="login-card glass" onSubmit={submit}>
        <div className="admin-mark">
          <LockKeyhole size={25} />
        </div>

        <span className="admin-kicker">PRIVATE AREA</span>

        <h1>
          Admin <em>Login</em>
        </h1>

        <p>Portfolio boshqaruv paneliga kirish.</p>

        <label htmlFor="admin-username">Admin username</label>
        <input
          id="admin-username"
          className="admin-login-input"
          type="text"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          autoComplete="username"
          autoFocus
        />

        <label htmlFor="admin-password">Admin password</label>

        <div className="admin-password-field">
          <input
            id="admin-password"
            className="admin-login-input"
            type={show ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parolni kiriting"
            autoComplete="current-password"
          />

          <button
            type="button"
            className="admin-password-toggle"
            onClick={() => setShow(!show)}
            aria-label={show ? "Parolni yashirish" : "Parolni ko‘rsatish"}
          >
            {show ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <button className="button-primary full-button" disabled={loading}>
          {loading ? "Tekshirilmoqda..." : "Kirish"}
          <ArrowUpRight size={16} />
        </button>

        <Link className="back-link" to="/">
          ← Portfolio'ga qaytish
        </Link>
      </form>
    </div>
  );
}


const blankProject = { name: "", type: "Website", category: "", description: "", techText: "", demo: "", github: "", image: "", published: true };
function AdminDashboard({ projects, setProjects, onLogout }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blankProject);
  const [notice, setNotice] = useState("");
  const openNew = () => { setEditing("new"); setForm(blankProject); };
  const openEdit = p => { setEditing(p.id); setForm({ ...p, techText: (p.tech || []).join(", ") }); };
  const save = async e => {
    e.preventDefault();
    const payload = {
      name: form.name,
      type: form.type,
      category: form.category,
      description: form.description,
      tech: form.techText.split(",").map(x => x.trim()).filter(Boolean),
      demo: form.demo,
      github: form.github,
      image: form.image,
      published: form.published,
    };
    try {
      const response = editing === "new"
        ? await api.post("/projects", payload)
        : await api.patch(`/projects/${editing}`, payload);
      setProjects(old => editing === "new"
        ? [response.data, ...old]
        : old.map(p => p.id === editing ? response.data : p));
      setEditing(null); setNotice("Loyiha saqlandi."); setTimeout(() => setNotice(""), 2500);
    } catch (err) {
      setNotice(err.response?.data?.message || "Loyihani saqlab bo‘lmadi.");
    }
  };
  const remove = async id => {
    if (!confirm("Bu loyihani o'chirishni xohlaysizmi?")) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects(old => old.filter(p => p.id !== id));
    } catch (err) {
      setNotice(err.response?.data?.message || "Loyihani o‘chirib bo‘lmadi.");
    }
  };
  const toggle = async id => {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    try {
      const { data } = await api.patch(`/projects/${id}`, { published: !project.published });
      setProjects(old => old.map(p => p.id === id ? data : p));
    } catch (err) {
      setNotice(err.response?.data?.message || "Holatni o‘zgartirib bo‘lmadi.");
    }
  };
  return <div className="admin-layout">
    <aside className="admin-sidebar"><Link className="logo" to="/">M<span>.</span>Y</Link><div className="sidebar-label">WORKSPACE</div><div className="sidebar-item active"><LayoutDashboard size={17} /> Projects</div><div className="sidebar-bottom"><button onClick={onLogout}><LogOut size={17} /> Chiqish</button><Link to="/">← Saytga qaytish</Link></div></aside>
    <main className="admin-main"><div className="admin-top"><div><span className="admin-kicker">CONTROL CENTER</span><h1>Projects <em>管理</em></h1><p>Portfolio loyihalarini shu yerdan boshqaring.</p></div><button className="button-primary" onClick={openNew}><Plus size={17} /> Yangi loyiha</button></div>
      {notice && <div className="notice"><Check size={16} />{notice}</div>}
      <div className="stats-row"><div className="stat-card glass"><span>JAMI LOYIHALAR</span><strong>{projects.length}</strong></div><div className="stat-card glass"><span>OMMAVIY</span><strong>{projects.filter(p => p.published).length}</strong></div><div className="stat-card glass"><span>YASHIRILGAN</span><strong>{projects.filter(p => !p.published).length}</strong></div></div>
      <div className="admin-project-list">{projects.map(p => <div className="admin-project glass" key={p.id}><div className="admin-project-icon">{p.type === "Telegram bot" ? <Bot /> : <Globe2 />}</div><div className="admin-project-info"><h3>{p.name}</h3><p>{p.type} · {p.category}</p></div><span className={`publish-state ${p.published ? "is-live" : ""}`}>{p.published ? "Published" : "Draft"}</span><button className="icon-action" onClick={() => toggle(p.id)} title="Publish status"><Eye size={17} /></button><button className="icon-action" onClick={() => openEdit(p)} title="Edit"><Pencil size={17} /></button><button className="icon-action danger" onClick={() => remove(p.id)} title="Delete"><Trash2 size={17} /></button></div>)}</div>
    </main>
    <AnimatePresence>{editing !== null && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && setEditing(null)}><motion.form className="project-modal glass" onSubmit={save} initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}>
      <div className="modal-heading"><div><span className="admin-kicker">PROJECT EDITOR</span><h2>{editing === "new" ? "Yangi loyiha" : "Loyihani tahrirlash"}</h2></div><button type="button" className="icon-action" onClick={() => setEditing(null)}><X /></button></div>
      <div className="form-grid">
        <label>Loyiha nomi<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Masalan: My Website" /></label>
        <label>Turi<select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Website</option><option>Telegram bot</option><option>Web application</option><option>Other</option></select></label>
        <label className="wide">Kategoriya<input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Full Stack / E-commerce" /></label>
        <label className="wide">Tavsif<textarea required rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Loyiha haqida qisqacha..." /></label>
        <label className="wide">Texnologiyalar (vergul bilan)<input value={form.techText} onChange={e => setForm({ ...form, techText: e.target.value })} placeholder="React, Node.js, Prisma" /></label>
        <label>Demo URL<input value={form.demo} onChange={e => setForm({ ...form, demo: e.target.value })} placeholder="https://..." /></label>
        <label>GitHub URL<input value={form.github} onChange={e => setForm({ ...form, github: e.target.value })} placeholder="https://github.com/..." /></label>
        <label className="wide">Rasm URL<input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://..." /></label>
      </div>
      <label className="publish-check"><input type="checkbox" checked={form.published} onChange={e => setForm({ ...form, published: e.target.checked })} /> Saytda hammaga ko'rinsin</label>
      <div className="modal-actions"><button type="button" className="button-ghost" onClick={() => setEditing(null)}>Bekor qilish</button><button className="button-primary"><Check size={16} /> Saqlash</button></div>
    </motion.form></motion.div>}</AnimatePresence>
  </div>;
}

function AdminRoute({ projects, setProjects }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    api.get("/auth/profile")
      .then(() => setLoggedIn(true))
      .catch(() => setLoggedIn(false))
      .finally(() => setChecking(false));
  }, []);
  useEffect(() => {
    if (!loggedIn) return;
    api.get("/projects/admin/all")
      .then(({ data }) => setProjects(data))
      .catch(() => { });
  }, [loggedIn, setProjects]);
  const login = () => setLoggedIn(true);
  const logout = async () => {
    try { await api.post("/auth/logout"); } catch { }
    setLoggedIn(false);
    navigate("/");
  };
  if (checking) return null;
  return loggedIn ? <AdminDashboard projects={projects} setProjects={setProjects} onLogout={logout} /> : <AdminLogin onLogin={login} />;
}

function App() {
  const [projects, setProjects] = useProjects();

  return (
    <BrowserRouter>
      <ScrollProgress />
      <AmbientEffects />

      <Routes>
        <Route
          path="/"
          element={<Home projects={projects} />}
        />

        <Route
          path="/admin"
          element={
            <AdminRoute
              projects={projects}
              setProjects={setProjects}
            />
          }
        />

        <Route path="*" element={<Home projects={projects} />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
