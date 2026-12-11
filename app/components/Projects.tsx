import Image from "next/image";
import type { CSSProperties } from "react";
import { projects, type Project } from "@/lib/data";
import SectionTitle from "./SectionTitle";

/** Couleurs des couvertures dégradées, attribuées dans l'ordre des projets. */
const COVER_COLORS: [string, string][] = [
  ["rgb(74 222 128 / 0.45)", "rgb(20 184 166 / 0.35)"],
  ["rgb(45 212 191 / 0.4)", "rgb(59 130 246 / 0.3)"],
  ["rgb(163 230 53 / 0.38)", "rgb(34 197 94 / 0.3)"],
  ["rgb(34 211 238 / 0.35)", "rgb(74 222 128 / 0.3)"],
  ["rgb(16 185 129 / 0.45)", "rgb(250 204 21 / 0.22)"],
  ["rgb(52 211 153 / 0.38)", "rgb(139 92 246 / 0.25)"],
  ["rgb(132 204 22 / 0.35)", "rgb(6 182 212 / 0.3)"],
];

const GROUPS = [
  { category: "perso", label: "Projets perso" },
  { category: "scolaire", label: "Projets scolaires — BTS SIO" },
] as const;

function Cover({ project, index }: { project: Project; index: number }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`Aperçu de ${project.title}`}
        fill
        sizes="(min-width: 640px) 320px, 100vw"
        className="object-cover"
      />
    );
  }
  // Dégradé de couleur en attendant une capture
  const [from, to] = COVER_COLORS[index % COVER_COLORS.length];
  return (
    <div
      aria-hidden="true"
      className="project-cover flex h-full w-full items-center justify-center"
      style={{ "--from": from, "--to": to } as CSSProperties}
    >
      <span className="font-mono text-3xl font-semibold tracking-tight text-white/80">
        {project.title
          .split(/\s+/)
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()}
      </span>
    </div>
  );
}

function ProjectLink({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
      {label} <span aria-hidden="true">↗</span>
      <span className="sr-only">: {title} (nouvel onglet)</span>
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    // data-reveal sur un conteneur à part : sa transition lente écraserait celle du survol de la carte
    <div data-reveal className="flex">
      <article className="card card-hover flex flex-1 flex-col overflow-hidden">
        <div className="relative aspect-[16/9] w-full shrink-0 border-b border-dashed border-neutral-800 bg-neutral-950">
          <Cover project={project} index={index} />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <h4 className="font-medium text-neutral-100">{project.title}</h4>
          <p className="text-sm leading-relaxed text-neutral-400">{project.description}</p>
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-1" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="badge">
                {t}
              </li>
            ))}
          </ul>
          {(project.live || project.github) && (
            <div className="flex flex-wrap gap-2 pt-1">
              {project.live && <ProjectLink href={project.live} label="Live" title={project.title} />}
              {project.github && <ProjectLink href={project.github} label="GitHub" title={project.title} />}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

/** Projets en grille, regroupés en « perso » et « scolaires ». */
export default function Projects() {
  return (
    <section id="projets" aria-labelledby="projets-title" className="section">
      <SectionTitle id="projets-title">Projets</SectionTitle>
      {GROUPS.map((group) => {
        const items = projects.filter((p) => p.category === group.category);
        if (items.length === 0) return null;
        return (
          <div key={group.category} className="mt-8">
            <h3 className="flex items-center gap-2 font-mono text-xs tracking-wide text-neutral-500 uppercase">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {group.label}
              <span className="text-neutral-700">({items.length})</span>
            </h3>
            <div className="reveal-stagger mt-4 grid gap-4 sm:grid-cols-2">
              {items.map((project) => (
                <ProjectCard key={project.title} project={project} index={projects.indexOf(project)} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
