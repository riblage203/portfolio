import { navLinks, profile } from "@/lib/data";

/** Barre de navigation flottante en verre : seule surface translucide de la page. */
export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3">
      <nav
        aria-label="Navigation principale"
        className="nav-glass mx-auto flex max-w-[1024px] items-center justify-between gap-2 rounded-full py-1 pr-1.5 pl-4"
      >
        <a href="#accueil" className="flex min-h-11 items-center text-[0.9375rem] font-semibold tracking-tight">
          {profile.name}
        </a>
        <div className="flex items-center gap-1">
          <ul className="hidden items-center sm:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-apple btn-prominent btn-small ml-1">
            Me contacter
          </a>
        </div>
      </nav>
    </header>
  );
}
