"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { type Category, type Project } from "@/lib/project-types";
import { Icon } from "./icons";
import { ProjectArt } from "./project-art";

gsap.registerPlugin(ScrollTrigger);

function ProjectLinks({project}: {project: Project}) {
  return <div className="project-links">
    <a className="text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Icon name="github" size={17}/> Repository <Icon name="upRight" size={15}/></a>
    {project.demoUrl && <a className="text-link" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live Demo <Icon name="upRight" size={15}/></a>}
    {!project.demoUrl && project.statusLabel && <span className="text-link project-status">{project.statusLabel}</span>}
  </div>;
}

export function ProjectsSection({orderedProjects}: {orderedProjects: Project[]}) {
  const [category, setCategory] = useState<Category>("Semua");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const categories: Category[] = [
    "Semua",
    ...(["Web Full-Stack", "Game", "AI & Algoritma"] as const).filter(category =>
      orderedProjects.some(project => project.category === category)
    ),
  ];
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);
  const filtered = orderedProjects.filter(p => category === "Semua" || p.category === category);

  useEffect(() => {
    const root = section.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = root.querySelectorAll<HTMLElement>(".project-card");
      if (!cards.length) return;

      gsap.from(cards, {
        opacity: 0,
        y: 24,
        duration: 0.68,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "all",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [category, orderedProjects]);

  return <section ref={section} id="projects" className="section projects-section">
    <div className="container">
      <div className="section-heading">
        <div><p className="eyebrow"><span className="eyebrow-line"/> 01 / PORTFOLIO</p><h2>Featured Projects<span className="heading-dot">.</span></h2></div>
        <p className="section-intro">Pilihan karya dari pengembangan web, algoritma, dan game.</p>
      </div>
      <div className="filters" aria-label="Filter kategori proyek">
        {categories.map(c => <button key={c} type="button" className={category === c ? "filter active" : "filter"} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
      <div className="project-grid">
        {filtered.map(project => <article className="project-card" key={project.repo}>
          <ProjectArt repo={project.repo}/>
          <div className="card-body">
            <p className="card-category">{project.category}{project.pin && <span className="featured-label"><Icon name="spark" size={12}/> Featured</span>}</p>
            <h3>{project.name}</h3>
            {project.role && <p className="role-label">{project.role}</p>}
            <p className="card-description">{project.cardDescription ?? project.description}</p>
            {project.note && <p className="project-note">{project.note}</p>}
            <div className="badges">{project.techStack.map(t => <span key={t}>{t}</span>)}</div>
            <div className="card-footer">
              <ProjectLinks project={project}/>
              <button type="button" className="detail-button" onClick={() => setSelected(project)} aria-label={`Detail ${project.name}`}>Detail <Icon name="arrow" size={16}/></button>
            </div>
          </div>
        </article>)}
      </div>
    </div>
    <dialog ref={dialog} className="project-dialog" onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} aria-labelledby="dialog-title">
      {selected && <div className="dialog-content">
        <button className="dialog-close" type="button" aria-label="Tutup detail" onClick={() => dialog.current?.close()}><Icon name="close"/></button>
        <ProjectArt repo={selected.repo}/>
        <div className="dialog-body">
          <p className="eyebrow">{selected.category}</p>
          <h2 id="dialog-title">{selected.name}</h2>
          {selected.role && <p className="role-label">{selected.role}</p>}
          <p>{selected.description}</p>
          {selected.note && <p className="project-note">{selected.note}</p>}
          {selected.highlights && <ul className="project-highlights">{selected.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>}
          {selected.details && <div className="project-detail-sections">
            <section><h3>Tujuan</h3><p>{selected.details.purpose}</p></section>
            <section><h3>Fitur utama</h3><ul>{selected.details.features.map(item => <li key={item}>{item}</li>)}</ul></section>
            <section><h3>Arsitektur & teknologi</h3><ul>{selected.details.architecture.map(item => <li key={item}>{item}</li>)}</ul></section>
            <section><h3>Deployment</h3><p>{selected.details.deployment}</p></section>
            <section><h3>Akses</h3><p>{selected.details.access}</p></section>
          </div>}
          <div className="badges">{selected.techStack.map(t => <span key={t}>{t}</span>)}</div>
          <ProjectLinks project={selected}/>
        </div>
      </div>}
    </dialog>
  </section>;
}

