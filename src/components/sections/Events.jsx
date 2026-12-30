import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Section from '../ui/Section';
import { eventsData } from '../../data/eventsData';

const filters = ['All', 2025, 2026];
const years = [2025, 2026];

export default function Events() {
  const [filter, setFilter] = useState('All');
  const visibleYears = filter === 'All' ? years : [filter];

  return (
    <Section id="events">
      <h2 className="mb-4 text-3xl font-bold text-ink">Events in 2025 and 2026</h2>

      <div role="group" aria-label="Filter events by year" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'border-ieeeBlue bg-ieeeBlue text-paper'
                  : 'border-line bg-card text-ink hover:bg-tint'
              }`}
            >
              {f === 'All' ? 'All Years' : f}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {visibleYears.map((year) => (
            <div key={year}>
              <h3 className="mb-3 mt-8 font-heading text-xl font-bold text-ieeeBlue">{year}</h3>
              <ul className="m-0 ml-1 list-none border-l-2 border-line p-0">
                {eventsData
                  .filter((e) => e.year === year)
                  .map((e) => (
                    <li key={e.id} className="relative pb-6 pl-6 last:pb-0">
                      <span
                        aria-hidden="true"
                        className="absolute left-[-0.4375rem] top-2 h-3 w-3 rounded-full bg-ieeeAmber"
                      />
                      <h4 className="font-heading text-lg font-bold text-ink">{e.title}</h4>
                      <p className="text-sm text-muted">{e.when}</p>
                      <p className="mt-1 text-ink">{e.description}</p>
                      {e.websiteUrl && (
                        <a
                          href={e.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-ieeeBlue hover:underline"
                        >
                          Visit Event Site →
                          <ExternalLink size={13} aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      )}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
