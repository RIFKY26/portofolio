import { Icon } from "@/components/icons";
import { HeroArt } from "@/components/hero-art";
import { ProjectsSection } from "@/components/projects-section";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { orderedProjects } from "@/lib/projects";
import { HeroEntrance } from "@/components/hero-entrance";

export default function Home() {
  return <main className="min-h-screen">
    <div className="dark-shell" id="top">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Rifky, kembali ke atas"><span className="brand-mark">R<span>F</span></span><span className="brand-name">Rifky<span> / Portfolio</span></span></a>
          <nav aria-label="Navigasi utama">
            <a href="#projects">Proyek</a><a href="#skills">Skills</a><a href="#about">Tentang</a><a href="#contact" className="nav-contact">Kontak <Icon name="upRight" size={15}/></a>
          </nav>
        </div>
      </header>
      <section className="container hero" id="hero">
        <HeroEntrance />
        <div className="hero-copy">
          <p className="hero-kicker" data-hero-animate><span/> PORTFOLIO / 2026</p>
          <h1 data-hero-animate>Rifky Fadhillah<br/><em>Akbar.</em></h1>
          <p className="hero-tagline" data-hero-animate>Software Engineer / Full-Stack &amp; Game Dev student</p>
          <p className="hero-description" data-hero-animate>Mahasiswa Ilmu Komputer UPI yang membangun aplikasi web, sistem backend, dan game.</p>
          <div className="hero-actions" data-hero-animate>
            <a href="#projects" className="primary-button">Lihat proyek <Icon name="arrow" size={19}/></a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="secondary-button"><Icon name="github" size={19}/> GitHub <Icon name="upRight" size={15}/></a>
          </div>
          <p className="location"><Icon name="pin" size={16}/> Bandung, Indonesia <span className="location-divider"/> UPI · 2024</p>
        </div>
        <HeroArt/>
      </section>
    </div>
    <ProjectsSection orderedProjects={orderedProjects}/>
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> 02 / TOOLKIT</p><h2>Skills &amp; Tech Stack<span className="heading-dot">.</span></h2></div></div>
        <div className="skills-grid">{skills.map(group => <article className="skill-card" key={group.title}>
          <h3>{group.title}</h3>
          <p className="skill-label">Utama</p><div className="badges main-badges">{group.main.map(s => <span key={s}>{s}</span>)}</div>
          <p className="skill-label">Pernah digunakan</p><div className="badges">{group.used.map(s => <span key={s}>{s}</span>)}</div>
        </article>)}</div>
      </div>
    </section>
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div><p className="eyebrow"><span className="eyebrow-line"/> 03 / ABOUT</p><h2>Tentang saya<span className="heading-dot">.</span></h2></div>
        <div className="about-copy">
          <p>Saya Rifky, mahasiswa Ilmu Komputer yang tertarik pada pengembangan full-stack dan game. Melalui proyek kuliah dan eksplorasi mandiri, saya belajar merancang antarmuka, menghubungkan API dengan database, serta menerapkan konsep pemrograman berorientasi objek.</p>
          <div className="education-card"><span className="education-icon"><Icon name="layers" size={25}/></span><div><h3>Universitas Pendidikan Indonesia</h3><p>S1 Ilmu Komputer · Angkatan 2024 · Bandung</p><p>Coursework mencakup praktikum Desain dan Pemrograman Berorientasi Objek (DPBO).</p></div></div>
        </div>
      </div>
    </section>
    <footer id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid"><div><p className="eyebrow"><span className="eyebrow-line"/> 04 / CONTACT</p><h2>Terhubung<span className="heading-dot">.</span></h2><p>Temukan proyek dan aktivitas saya di GitHub.</p></div>
          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github"/> GitHub <Icon name="upRight" size={16}/></a>
            {profile.email && <a href={`mailto:${profile.email}`}><Icon name="mail"/> Email <Icon name="upRight" size={16}/></a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin"/> LinkedIn <Icon name="upRight" size={16}/></a>}
            {profile.cvUrl && <a href={profile.cvUrl} target="_blank" rel="noreferrer"><Icon name="file"/> CV <Icon name="upRight" size={16}/></a>}
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">Kembali ke atas ↑</a></div>
      </div>
    </footer>
  </main>;
}

