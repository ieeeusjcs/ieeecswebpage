import { ExternalLink } from 'lucide-react';
import Section from '../ui/Section';
import { flagshipsData } from '../../data/flagshipsData';

export default function Flagships() {
  return (
    <Section id="flagships">
      <h2 className="mb-4 text-3xl font-bold text-ink">Flagship programmes</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {flagshipsData.map((f) => (
          <article
            key={f.id}
            className="flex flex-col rounded-xl border border-line bg-card p-6 shadow-sm"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-ieeeAmber">
              {f.tagline}
            </p>
            <h3 className="mt-1 font-heading text-2xl font-bold text-ink">{f.title}</h3>

            <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
              {f.badges.map((b, i) => (
                <li
                  key={b}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    i === 0
                      ? 'border border-ieeeAmber bg-tint text-ieeeAmber'
                      : 'bg-tint text-ieeeBlue'
                  }`}
                >
                  {b}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-ink">{f.description}</p>

            {f.microTag && (
              <p className="mt-3 font-mono text-xs tracking-wider text-muted">{f.microTag}</p>
            )}

            <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
              <a
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-ieeeBlue px-4 py-2.5 font-semibold text-paper transition-opacity hover:opacity-90"
              >
                Visit Website
                <ExternalLink size={16} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              {f.extraLink && (
                <a
                  href={f.extraLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-ieeeBlue hover:underline"
                >
                  {f.extraLink.label}
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
