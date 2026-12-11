import type { CSSProperties } from "react";
import { skills } from "@/lib/data";
import SectionHeader from "./SectionHeader";

/** Compétences : grille de pastilles avec logo, en couleur du texte (clair ou sombre). */
export default function Skills() {
  const all = skills.flat();
  return (
    <section id="competences" aria-labelledby="competences-title" className="section-apple container-apple">
      <SectionHeader id="competences-title" eyebrow="Compétences">
        Mes outils au quotidien.
      </SectionHeader>
      <ul data-reveal className="reveal-stagger grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
        {all.map((skill, i) => (
          <li
            key={skill.name}
            className="tile flex flex-col items-center gap-3 rounded-[var(--radius-lg)] px-2 py-6"
            style={{ "--i": i } as CSSProperties}
          >
            {/* Logo Simple Icons via CDN : 2e couleur utilisée en mode sombre */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://cdn.simpleicons.org/${skill.icon}/1d1d1f/f5f5f7`}
              alt=""
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
              className="h-8 w-8"
            />
            <span className="footnote font-medium">{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
