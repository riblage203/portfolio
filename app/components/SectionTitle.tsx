/** Titre de section : numéro vert (01, 02…) puis titre entre crochets [ Projets ]. */
export default function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="section-index font-mono text-xs text-accent" />
      <h2 id={id} className="bracket-title font-sans text-lg font-medium tracking-tight text-neutral-100">
        {children}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-neutral-800 to-transparent" />
    </div>
  );
}
