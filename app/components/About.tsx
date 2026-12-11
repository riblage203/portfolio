import { profile } from "@/lib/data";
import Typing from "./Typing";
import SectionHeader from "./SectionHeader";

/** À propos : les puces du profil en grand, le gras ressort sur le texte gris. */
export default function About() {
  // Chaque ligne commence quand la précédente se termine
  const STEP = 45;
  const lines = profile.bullets.map((bullet, i) => ({
    bullet,
    start: 300 + profile.bullets.slice(0, i).join(" ").split(/\s+/).filter(Boolean).length * STEP,
  }));

  return (
    <section id="apropos" aria-labelledby="apropos-title" className="section-apple container-apple">
      <SectionHeader id="apropos-title" eyebrow="À propos">
        En quelques mots.
      </SectionHeader>
      <ul data-reveal className="tile space-y-5 p-8 sm:p-12">
        {lines.map(({ bullet, start }) => (
          <li key={bullet} className="title-3 text-2 font-semibold">
            <Typing text={bullet} by="word" step={STEP} start={start} />
          </li>
        ))}
      </ul>
    </section>
  );
}
