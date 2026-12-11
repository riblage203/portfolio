"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Project } from "@/lib/data";

/** Teinte de l'icône et du halo de chaque projet, attribuée dans l'ordre. */
const HUES = [200, 145, 265, 30, 175, 220, 330];

const FILTERS = [
  { id: "tous", label: "Tous" },
  { id: "perso", label: "Perso" },
  { id: "scolaire", label: "BTS SIO" },
] as const;
type Filter = (typeof FILTERS)[number]["id"];

/** Notes de la carte Sparkeys : position, longueur, teinte, vitesse et décalage. */
const NOTES = [
  [160, 200, 3.6, 0],
  [90, 280, 4.4, 1.2],
  [130, 200, 3.2, 2.1],
  [70, 165, 4.8, 0.6],
  [180, 265, 3.9, 1.8],
  [100, 200, 4.2, 2.9],
  [140, 300, 3.4, 0.3],
  [80, 180, 4.6, 1.5],
  [120, 230, 3.7, 2.4],
] as const;

function initials(title: string) {
  return title
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function PianoRoll() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[#0b0b12]">
      <div className="piano-roll">
        {NOTES.map(([len, hue, dur, delay], i) => (
          <span
            key={i}
            style={
              {
                "--len": `${len}px`,
                "--h": hue,
                "--dur": `${dur}s`,
                "--delay": `-${delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="piano-keys" />
    </div>
  );
}

function Links({ project }: { project: Project }) {
  if (!project.live && !project.github) return null;
  return (
    <div className="mt-auto flex flex-wrap gap-x-5 pt-4">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="link-apple">
          Voir le site <span aria-hidden="true" data-arrow="out">↗</span>
          <span className="sr-only">: {project.title} (nouvel onglet)</span>
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-apple">
          Voir sur GitHub <span aria-hidden="true" data-arrow="out">↗</span>
          <span className="sr-only">: {project.title} (nouvel onglet)</span>
        </a>
      )}
    </div>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <p className="footnote text-2 mt-3">
      {project.category === "perso" ? "Projet perso" : "Projet BTS SIO"} · {project.tech.join(", ")}
    </p>
  );
}

/** Grande carte : visuel à droite (ou en haut sur mobile). */
type TileProps = { project: Project; className: string; style: CSSProperties };

function WideTile({ project, className, style }: TileProps) {
  return (
    <article className={`tile tile-hover grid sm:col-span-2 sm:grid-cols-[1fr_1fr] ${className}`} style={style}>
      <div className="flex flex-col p-7 sm:p-9">
        <h3 className="title-2 text-[1.75rem]">{project.title}</h3>
        <p className="text-2 mt-3">{project.description}</p>
        <Meta project={project} />
        <Links project={project} />
      </div>
      <div className="relative order-first min-h-56 sm:order-none sm:min-h-full">
        {project.image ? (
          <Image src={project.image} alt={`Aperçu de ${project.title}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
        ) : (
          <PianoRoll />
        )}
      </div>
    </article>
  );
}

function Tile({ project, className, style }: TileProps) {
  return (
    <article className={`tile tile-tint tile-hover flex flex-col p-7 ${className}`} style={style}>
      {project.image ? (
        <div className="relative -mx-7 -mt-7 mb-6 aspect-video">
          <Image src={project.image} alt={`Aperçu de ${project.title}`} fill sizes="(min-width: 900px) 33vw, 100vw" className="object-cover" />
        </div>
      ) : (
        <div aria-hidden="true" className="app-icon mb-6">
          {initials(project.title)}
        </div>
      )}
      <h3 className="title-2">{project.title}</h3>
      <p className="subhead text-2 mt-2">{project.description}</p>
      <Meta project={project} />
      <Links project={project} />
    </article>
  );
}

/** Grille de projets filtrable (contrôle segmenté). Le premier projet perso prend deux colonnes pour son visuel. */
export default function ProjectGrid({ projects, githubUrl }: { projects: Project[]; githubUrl: string }) {
  const [filter, setFilter] = useState<Filter>("tous");
  // Les cartes ne s'animent qu'après un changement de filtre (pas au chargement)
  const [changed, setChanged] = useState(false);
  const index = FILTERS.findIndex((f) => f.id === filter);
  const visible = projects.filter((p) => filter === "tous" || p.category === filter);
  const wide = visible.find((p) => p.category === "perso");

  return (
    <>
      <div className="mb-8 flex justify-center">
        <div
          role="group"
          aria-label="Filtrer les projets"
          className="segmented"
          style={{ "--count": FILTERS.length, "--index": index } as CSSProperties}
        >
          <span aria-hidden="true" className="segmented-thumb" />
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setChanged(true);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} projet{visible.length > 1 ? "s" : ""} affiché{visible.length > 1 ? "s" : ""}
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => {
          const props: TileProps = {
            project,
            // La clé inclut le filtre : chaque changement rejoue l'entrée des cartes
            className: changed ? "tile-enter" : "",
            style: { "--h": HUES[projects.indexOf(project) % HUES.length], "--i": i } as CSSProperties,
          };
          const key = `${filter}-${project.title}`;
          return project === wide ? <WideTile key={key} {...props} /> : <Tile key={key} {...props} />;
        })}
        {filter !== "scolaire" && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            key={`${filter}-github`}
            className={`tile tile-hover flex min-h-48 flex-col justify-end p-7 ${changed ? "tile-enter" : ""}`}
            style={{ "--i": visible.length } as CSSProperties}
          >
            <span className="title-2">Encore plus sur GitHub</span>
            <span className="link-apple mt-1 min-h-0">
              github.com/{githubUrl.split("/").pop()} <span aria-hidden="true" data-arrow="out">↗</span>
            </span>
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        )}
      </div>
    </>
  );
}
