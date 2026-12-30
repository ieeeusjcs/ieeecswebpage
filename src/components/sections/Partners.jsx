import Section from '../ui/Section';
import { partnersData } from '../../data/partnersData';

const chip =
  'rounded-md border border-line bg-card px-4 py-2.5 text-center font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0';

function Tier({ title, children }) {
  return (
    <>
      <h3 className="mb-3 mt-8 text-lg font-bold text-ink">{title}</h3>
      {children}
    </>
  );
}

export default function Partners() {
  return (
    <Section id="partners">
      <h2 className="mb-2 text-3xl font-bold text-ink">Partners and sponsors</h2>
      <p className="text-muted">Thank you to every organisation that backed our work.</p>

      <Tier title="Annual partners">
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
          {partnersData.annual.map((name) => (
            <li
              key={name}
              className="rounded-lg border-2 border-ieeeBlue bg-card px-6 py-5 text-center text-lg font-bold text-ink shadow-md"
            >
              {name}
            </li>
          ))}
        </ul>
      </Tier>

      <Tier title="Title partner, J’PuraXtreme 3.0">
        <ul className="m-0 list-none p-0">
          {partnersData.title.map((p) => (
            <li
              key={p.name}
              className="rounded-lg border-2 border-ieeeAmber bg-tint px-6 py-6 text-center shadow-lg"
            >
              <span className="block font-heading text-2xl font-bold text-ink">{p.name}</span>
              <span className="text-sm text-muted">Title partner, {p.event}</span>
            </li>
          ))}
        </ul>
      </Tier>

      <Tier title="Event and project partners">
        {/* Mobile and reduced motion: static wrapping grid */}
        <ul className="m-0 flex list-none flex-wrap gap-3 p-0 md:hidden motion-reduce:md:flex">
          {partnersData.event.map((name) => (
            <li key={name} className={chip}>
              {name}
            </li>
          ))}
        </ul>
        {/* Desktop: marquee that pauses on hover/focus */}
        <div
          className="marquee hidden overflow-hidden py-2 md:block motion-reduce:hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)',
          }}
        >
          <ul className="marquee-track m-0 list-none p-0">
            {[0, 1].map((copy) =>
              partnersData.event.map((name) => (
                <li
                  key={`${copy}-${name}`}
                  aria-hidden={copy === 1 ? 'true' : undefined}
                  className={`${chip} mr-3 shrink-0 whitespace-nowrap`}
                >
                  {name}
                </li>
              )),
            )}
          </ul>
        </div>
      </Tier>

      <Tier title="Knowledge partners">
        <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
          {partnersData.knowledge.map((name) => (
            <li key={name} className={chip}>
              {name}
            </li>
          ))}
        </ul>
      </Tier>

      <p className="mt-8 text-sm text-muted">Want to partner with us? Write to the address below.</p>
    </Section>
  );
}
