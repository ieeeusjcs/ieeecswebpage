import { motion } from 'framer-motion';
import StatCard from '../ui/StatCard';
import { siteData } from '../../data/siteData';

export default function Hero() {
  return (
    <div className="py-14 md:py-16">
      <div className="mx-auto max-w-[62rem] px-5">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-[20ch] font-heading font-bold leading-tight text-ink"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)' }}
        >
          {siteData.headline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="mt-4 max-w-[60ch] text-lg text-muted"
        >
          {siteData.subheadline}
        </motion.p>
        <motion.ul
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="mt-6 flex flex-wrap gap-x-8 gap-y-4 p-0"
        >
          {siteData.facts.map((f) => (
            <StatCard key={f.label} value={f.value} label={f.label} />
          ))}
        </motion.ul>
      </div>
    </div>
  );
}
