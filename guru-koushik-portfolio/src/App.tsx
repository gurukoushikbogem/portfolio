import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Code2, Cpu, Layers3, BriefcaseBusiness, GraduationCap, Sparkles, Menu, X } from 'lucide-react'
import { useState } from 'react'

const skills = [
  { title: 'Languages', items: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'SQL'] },
  { title: 'Frontend & Backend', items: ['React', 'Angular', 'FastAPI', 'Node.js', 'REST APIs'] },
  { title: 'AI & Data', items: ['RAG', 'LLMs', 'LlamaIndex', 'ChromaDB', 'Qdrant', 'Embeddings'] },
  { title: 'Cloud & DevOps', items: ['Docker', 'Kubernetes', 'Azure', 'CI/CD', 'PostgreSQL'] },
]
const projects = [
  { number: '01', title: 'Agentic RAG Research Assistant', type: 'AI / BACKEND SYSTEMS', description: 'A research assistant that retrieves and synthesizes academic knowledge from ArXiv and Semantic Scholar. Built an intent-aware retrieval pipeline with MMR, reranking, and conversational memory.', tags: ['Python', 'FastAPI', 'LlamaIndex', 'ChromaDB', 'OpenAI'], detail: 'Intent classification · MMR retrieval · Cross-encoder reranking' },
  { number: '02', title: 'MapUp Geofencing Platform', type: 'FULL-STACK / REAL-TIME', description: 'A vehicle geofencing application for defining geographic zones, tracking vehicle locations, detecting zone entry and exit events, and delivering live alerts.', tags: ['React', 'TypeScript', 'Go', 'PostgreSQL', 'WebSockets'], detail: 'Polygon geofencing · JWT authentication · Live alert streaming' },
]
const experience = [
  { role: 'Software Engineer', company: 'Chubb', period: 'Aug 2025 — Present', description: 'Building and improving software systems with a focus on backend services, AI-enabled document workflows, and scalable cloud-native infrastructure.' },
  { role: 'Software Engineer Intern', company: 'Chubb', period: 'Jan 2025 — Jul 2025', description: 'Contributed to engineering initiatives across application development, APIs, and modern cloud tooling.' },
  { role: 'Programming Mentor', company: 'Smart Interviews', period: 'Feb 2024 — Nov 2024', description: 'Mentored 250+ students in data structures, algorithms, problem-solving strategies, and coding interview preparation.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}>GK<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>)}
        <a className="nav-cta" href="mailto:GURUKOUSHIK08@GMAIL.COM">Let's talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main id="home">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · INDIA</div>
          <h1>Building software<br />that <span className="gradient-text">moves ideas</span><br />into reality.</h1>
          <p className="hero-sub">Hey, I'm <strong>Guru Koushik Bogem</strong> — a software engineer interested in scalable backend systems, full-stack products, and practical AI applications.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a><a className="button secondary" href="#contact">Get in touch</a></div>
          <div className="social-row"><a href="https://github.com/gurukoushikbogem" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://www.linkedin.com/in/guru-koushik-bogem-359041230/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="mailto:GURUKOUSHIK08@GMAIL.COM" aria-label="Email"><Mail size={18} /></a><span className="social-note">Open to meaningful engineering opportunities</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract developer illustration"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="core-card"><div className="terminal-top"><i /><i /><i /><span>developer.ts</span></div><div className="code-lines"><p><b>const</b> engineer = {'{'}</p><p className="indent">name: <em>'Guru Koushik'</em>,</p><p className="indent">focus: <em>'Building things'</em>,</p><p className="indent">curiosity: <em>true</em>,</p><p>{'}'}</p><p className="code-gap"><b>engineer</b>.create();<span className="cursor">▍</span></p></div><div className="terminal-footer"><span><span className="status-dot" /> Available to connect</span><span>● TypeScript</span></div></div><div className="float-chip chip-ai"><Sparkles size={15} /> AI + RAG</div><div className="float-chip chip-cloud"><Layers3 size={15} /> Cloud native</div><div className="float-chip chip-code"><Code2 size={15} /> Full stack</div></div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section id="about" className="section-wrap section-block">
        <div className="section-heading"><span className="eyebrow">01 / ABOUT</span><h2>Engineer by craft.<br /><span className="muted">Curious by default.</span></h2></div>
        <div className="about-grid"><p className="about-lead">I enjoy turning complex problems into reliable, thoughtfully designed software.</p><div className="about-text"><p>My work spans product engineering and AI systems — from building APIs and responsive interfaces to experimenting with retrieval-augmented generation, document intelligence, and cloud infrastructure.</p><p>I value clean engineering, continuous learning, and building products that solve real problems. I bring a strong foundation in data structures and algorithms alongside hands-on experience shipping software.</p><div className="about-facts"><div><strong>9.05/10</strong><span>Academic CGPA</span></div><div><strong>250+</strong><span>Students mentored</span></div><div><strong>400+</strong><span>Coding problems</span></div></div></div></div>
      </section>

      <section id="experience" className="section-wrap section-block">
        <div className="section-heading"><span className="eyebrow">02 / EXPERIENCE</span><h2>Where I've<br /><span className="muted">made an impact.</span></h2></div>
        <div className="timeline">{experience.map((item, i) => <article className="timeline-item" key={item.role}><div className="timeline-marker">0{i + 1}</div><div className="timeline-content"><div className="timeline-top"><div><h3>{item.role}</h3><p className="company">{item.company}</p></div><span className="period">{item.period}</span></div><p className="description">{item.description}</p></div></article>)}</div>
      </section>

      <section id="projects" className="section-wrap section-block">
        <div className="section-heading"><span className="eyebrow">03 / SELECTED WORK</span><h2>Things I've<br /><span className="muted">built & explored.</span></h2></div>
        <div className="project-grid">{projects.map(p => <article className="project-card" key={p.number}><div className="project-top"><span className="project-number">/{p.number}</span><span className="project-type">{p.type}</span></div><div className="project-icon">{p.number === '01' ? <Sparkles size={25} /> : <MapPin size={25} />}</div><h3>{p.title}</h3><p className="description">{p.description}</p><p className="project-detail">↳ {p.detail}</p><div className="tag-list">{p.tags.map(t => <span key={t}>{t}</span>)}</div></article>)}</div>
      </section>

      <section id="skills" className="section-wrap section-block">
        <div className="section-heading"><span className="eyebrow">04 / TOOLKIT</span><h2>Technologies I<br /><span className="muted">work with.</span></h2></div>
        <div className="skills-grid">{skills.map((s, i) => <article className="skill-card" key={s.title}><div className="skill-card-top"><span>0{i + 1}</span>{i === 0 ? <Code2 /> : i === 1 ? <Layers3 /> : i === 2 ? <Cpu /> : <BriefcaseBusiness />}</div><h3>{s.title}</h3><div className="tag-list">{s.items.map(t => <span key={t}>{t}</span>)}</div></article>)}</div>
      </section>

      <section className="section-wrap education-strip"><div className="edu-icon"><GraduationCap size={25} /></div><div><span className="eyebrow">EDUCATION</span><h3>VNR Vignana Jyothi Institute of Engineering and Technology</h3><p>B.Tech · Computer Science & Engineering · 2021–2025</p></div><strong className="cgpa">9.05 <small>/ 10</small></strong></section>

      <section id="contact" className="section-wrap contact-section"><span className="eyebrow">05 / CONTACT</span><h2>Have something<br />interesting in <span className="gradient-text">mind?</span></h2><p>I'm always happy to connect about engineering, building products, and exciting opportunities.</p><a className="button primary contact-button" href="mailto:GURUKOUSHIK08@GMAIL.COM">Say hello <ArrowUpRight size={17} /></a><div className="contact-links"><a href="https://github.com/gurukoushikbogem" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href="https://www.linkedin.com/in/guru-koushik-bogem-359041230/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href="mailto:GURUKOUSHIK08@GMAIL.COM"><Mail size={17} /> Email</a></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home">GK<span>.</span></a><span>Designed & built by Guru Koushik Bogem</span><span>© {new Date().getFullYear()}</span></footer>
  </>
}
export default App
