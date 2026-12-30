import { Mail } from 'lucide-react';
import Section from '../ui/Section';
import { Facebook, Instagram, Linkedin } from '../ui/BrandIcons';
import { siteData } from '../../data/siteData';

const icons = { Email: Mail, LinkedIn: Linkedin, Instagram, Facebook };

export default function Contact() {
  return (
    <Section id="contact">
      <h2 className="mb-4 text-3xl font-bold text-ink">Contact and follow us</h2>
      <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
        {siteData.contact.map((c) => {
          const Icon = icons[c.label];
          const external = !c.href.startsWith('mailto:');
          return (
            <li key={c.label}>
              <a
                href={c.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2.5 font-medium text-ieeeBlue transition-colors hover:bg-tint"
              >
                {Icon && <Icon size={18} aria-hidden="true" />}
                {c.value ?? c.label}
                {external && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
