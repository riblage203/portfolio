import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="container-apple footnote text-2 pb-12">
      <div className="flex flex-col gap-3 border-t border-[var(--separator)] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.name}. Construit avec Next.js, hébergé sur Vercel.</p>
        <ul className="flex gap-5">
          {profile.links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link-apple min-h-11"
                >
                  {link.label}
                  {external && <span className="sr-only"> (nouvel onglet)</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
