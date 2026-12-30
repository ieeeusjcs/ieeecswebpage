import { ExternalLink } from 'lucide-react';
import Section from '../ui/Section';
import { awards, vToolsReports } from '../../data/recognitionData';

export default function Recognition() {
  return (
    <Section id="recognition">
      <h2 className="mb-4 text-3xl font-bold text-ink">Reports and recognition</h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-xl font-bold text-ink">Recognition</h3>
          <ul className="list-disc space-y-2 pl-5 text-ink marker:text-ieeeAmber">
            {awards.map((a) => (
              <li key={a.id}>{a.text}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-2 text-xl font-bold text-ink">Event reports on vTools</h3>
          <ul className="m-0 list-none space-y-2 p-0">
            {vToolsReports.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ieeeBlue underline-offset-2 hover:underline"
                >
                  {r.title}
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
