import Section from '../ui/Section';
import { siteData } from '../../data/siteData';
import { committeeData } from '../../data/committeeData';

export default function About() {
  return (
    <Section id="about">
      <h2 className="mb-4 text-3xl font-bold text-ink">About the chapter</h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <p className="text-ink">{siteData.about.text}</p>
          <p className="mt-4 text-sm text-muted">{siteData.about.note}</p>
        </div>
        <div>
          <h3 className="mb-2 text-xl font-bold text-ink">Committee</h3>
          <ul className="m-0 list-none rounded-lg border border-line bg-card p-0">
            {committeeData.map((m) => (
              <li key={m.id} className="border-b border-line px-4 py-3 last:border-b-0">
                <span className="block font-medium text-ink">{m.name}</span>
                <span className="block text-sm text-muted">{m.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
