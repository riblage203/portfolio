import type { CSSProperties } from "react";

type Segment = { text: string; bold: boolean };

/** Découpe « texte avec **gras** » en segments. */
function parse(text: string): Segment[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("**") && part.endsWith("**")
        ? { text: part.slice(2, -2), bold: true }
        : { text: part, bold: false },
    );
}

/**
 * Texte qui « s'écrit » de gauche à droite : chaque lettre (ou chaque mot) apparaît
 * l'une après l'autre. Les segments entourés de **…** ressortent en gras.
 * Les lecteurs d'écran lisent le texte entier, une seule fois.
 *
 * L'animation démarre quand le parent [data-reveal] devient visible,
 * ou au chargement si `auto` est vrai.
 */
export default function Typing({
  text,
  by = "char",
  step = 30,
  start = 0,
  auto = false,
}: {
  text: string;
  /** Unité animée : la lettre ou le mot. */
  by?: "char" | "word";
  /** Écart entre deux unités, en millisecondes. */
  step?: number;
  /** Décalage avant la première unité, en millisecondes. */
  start?: number;
  /** Démarre au chargement au lieu d'attendre l'entrée à l'écran. */
  auto?: boolean;
}) {
  const segments = parse(text);
  let index = 0;
  const unit = (content: string, key: string) => (
    <span key={key} className="typing-unit" style={{ "--d": `${start + index++ * step}ms` } as CSSProperties}>
      {content}
    </span>
  );

  return (
    <>
      <span className="sr-only">{segments.map((s) => s.text).join("")}</span>
      <span aria-hidden="true" className={auto ? "typing-auto" : undefined}>
        {segments.map((segment, s) => {
          const parts = segment.text.split(/(\s+)/).filter(Boolean).map((word, w) => {
            if (/^\s+$/.test(word)) return word;
            const key = `${s}-${w}`;
            if (by === "word") return unit(word, key);
            // Le mot reste insécable : le retour à la ligne se fait entre les mots
            return (
              <span key={key} className="inline-block whitespace-nowrap">
                {[...word].map((char, c) => unit(char, `${key}-${c}`))}
              </span>
            );
          });
          return segment.bold ? (
            <strong key={s} className="text-label font-semibold">
              {parts}
            </strong>
          ) : (
            <span key={s}>{parts}</span>
          );
        })}
      </span>
    </>
  );
}
