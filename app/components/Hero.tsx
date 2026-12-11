import Image from "next/image";
import { profile } from "@/lib/data";
import Typing from "./Typing";

function Avatar() {
  const className = "h-24 w-24 rounded-full object-cover shadow-[0_8px_30px_rgb(0_0_0/0.12)]";
  if (profile.avatar) {
    return (
      <Image src={profile.avatar} alt={`Photo de ${profile.name}`} width={96} height={96} priority className={className} />
    );
  }
  // Monogramme en attendant une photo
  const initials = profile.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  return (
    <div
      aria-hidden="true"
      className={`${className} flex items-center justify-center bg-gradient-to-br from-[#5ac8fa] to-[#0071e3] text-3xl font-semibold tracking-tight text-white`}
    >
      {initials}
    </div>
  );
}

/** Haut de page centré : photo, nom en très grand, rôle, accroche et deux actions. */
export default function Hero() {
  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="container-apple flex min-h-[min(88dvh,860px)] flex-col items-center justify-center pt-28 pb-16 text-center"
    >
      <div className="hero-stagger flex flex-col items-center">
        <Avatar />
        <p className="eyebrow mt-8">{profile.role}</p>
        <h1 id="hero-title" className="display mt-3">
          <Typing text={`${profile.name}.`} start={200} step={40} auto />
        </h1>
        <p className="title-3 text-2 mt-6 max-w-2xl font-normal">{profile.tagline}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a href="#projets" className="btn-apple btn-prominent">
            Voir mes projets
          </a>
          <a href={`mailto:${profile.email}`} className="link-apple text-[1.0625rem]">
            M&apos;écrire <span aria-hidden="true">›</span>
          </a>
        </div>
      </div>
    </section>
  );
}
