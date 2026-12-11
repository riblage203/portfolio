import { experiences, type Experience as Item } from "@/lib/data";
import SectionHeader from "./SectionHeader";

/** Icônes au trait (dessinées ici, même épaisseur que le texte voisin). */
function KindIcon({ kind }: { kind: Item["kind"] }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "travail" ? (
        <>
          <rect x="3" y="7" width="18" height="13" rx="2.5" />
          <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18" />
        </>
      ) : (
        <>
          <path d="M12 4 2.5 9 12 14l9.5-5L12 4Z" />
          <path d="M6.5 11.2V16c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-4.8M21.5 9v5" />
        </>
      )}
    </svg>
  );
}

/** Parcours : liste groupée façon Réglages, une ligne par expérience. */
export default function Experience() {
  return (
    <section id="parcours" aria-labelledby="parcours-title" className="section-apple container-apple">
      <SectionHeader id="parcours-title" eyebrow="Parcours">
        D&apos;où je viens.
      </SectionHeader>
      <ol data-reveal className="tile">
        {experiences.map((item) => {
          const ongoing = item.status === "ongoing";
          return (
            <li key={item.organization} className="list-row relative flex gap-5 p-6 sm:p-8">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] text-white ${
                  item.kind === "travail" ? "bg-gradient-to-br from-[#ff9f0a] to-[#ff6a00]" : "bg-gradient-to-br from-[#5ac8fa] to-[#0071e3]"
                }`}
              >
                <KindIcon kind={item.kind} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[1.25rem] font-semibold tracking-tight">{item.organization}</h3>
                  <p className="footnote text-2 tabular-nums">
                    {item.start} – {item.end}
                  </p>
                </div>
                <p className="text-2 mt-0.5">{item.role}</p>
                <p className="footnote mt-2 inline-flex items-center gap-1.5 font-medium">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${ongoing ? "bg-[var(--green)]" : "bg-[var(--label-3)]"}`}
                  />
                  <span className={ongoing ? "text-[var(--green)]" : "text-2"}>{ongoing ? "En cours" : "Terminé"}</span>
                </p>
                <ul className="subhead text-2 mt-4 space-y-1.5">
                  {item.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
