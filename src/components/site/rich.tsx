import { Link } from "@tanstack/react-router";

/** Текст со ссылками вида [подпись](/путь) или [подпись](https://…). */
export function rich(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  if (parts.length === 1) return text;
  return parts.map((part, k) => {
    const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (!m) return part;
    const [, label, href] = m;
    const cls = "text-gold underline underline-offset-4 decoration-gold/40 hover:text-gold-bright";
    return href.startsWith("/") ? (
      <Link key={k} to={href} className={cls}>
        {label}
      </Link>
    ) : (
      <a key={k} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
      </a>
    );
  });
}
