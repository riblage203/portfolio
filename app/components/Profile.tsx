import Image from "next/image";
import { profile } from "@/lib/data";
import ParisClock from "./ParisClock";
import RichText from "./RichText";

function Avatar() {
  const className = "h-14 w-14 rounded-2xl border border-accent/30 object-cover";
  if (profile.avatar) {
    return (
      <Image
        src={profile.avatar}
        alt={`Photo de ${profile.name}`}
        width={56}
        height={56}
        priority
        className={className}
      />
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
      className={`${className} flex items-center justify-center bg-gradient-to-br from-green-500/25 to-teal-500/10 font-mono text-lg font-semibold text-accent`}
    >
      {initials}
    </div>
  );
}

/** Haut de page : identité, accroche, boutons d'action et puces. */
export default function Profile() {
  return (
    <section id="accueil" aria-labelledby="profil-title" className="section pt-28 sm:pt-36">
      <div data-reveal>
        <div className="flex items-center gap-4">
          <Avatar />
          <div className="min-w-0 font-mono text-xs text-neutral-400">
            <p className="text-sm text-neutral-300">@{profile.handle}</p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2">
              <span>{profile.location}</span>
              <span aria-hidden="true" className="text-neutral-700">·</span>
              <ParisClock />
            </p>
          </div>
        </div>

        <h1 id="profil-title" className="mt-8 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-2xl font-medium tracking-tight text-accent sm:text-3xl">{profile.role}</p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">{profile.tagline}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#contact" className="btn btn-primary">
            Me contacter
          </a>
          <a href="#projets" className="btn">
            Voir mes projets <span aria-hidden="true">↓</span>
          </a>
          {profile.links
            .filter((link) => link.href.startsWith("http"))
            .map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 px-2 font-mono text-sm text-neutral-400 hover:text-accent"
              >
                {link.label}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            ))}
        </div>
      </div>

      <ul data-reveal className="mt-12 space-y-2 text-[15px] leading-relaxed text-neutral-400">
        {profile.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
            <span>
              <RichText text={bullet} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
