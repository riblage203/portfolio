import Typing from "./Typing";

/** En-tête de section : sur-titre discret puis grand titre qui s'écrit lettre par lettre. */
export default function SectionHeader({
  id,
  eyebrow,
  children,
}: {
  id: string;
  eyebrow: string;
  children: string;
}) {
  return (
    <header data-reveal className="mb-10 sm:mb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="headline-xl mt-2">
        <Typing text={children} start={150} />
      </h2>
    </header>
  );
}
