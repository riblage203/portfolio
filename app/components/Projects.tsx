import { github, projects } from "@/lib/data";
import ProjectGrid from "./ProjectGrid";
import SectionHeader from "./SectionHeader";

/** Projets : grille façon « bento », filtrable entre perso et BTS. */
export default function Projects() {
  return (
    <section id="projets" aria-labelledby="projets-title" className="section-apple container-apple">
      <SectionHeader id="projets-title" eyebrow="Projets">
        Ce que j&apos;ai construit.
      </SectionHeader>
      <div data-reveal>
        <ProjectGrid projects={projects} githubUrl={`https://github.com/${github.login}`} />
      </div>
    </section>
  );
}
