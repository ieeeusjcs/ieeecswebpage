import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import useTheme from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-black text-ieeeBlue"
      >
        IEEE Computer Society Student Branch Chapter
      </motion.h1>
      <p className="mt-3 text-muted">University of Sri Jayewardenepura</p>
      <button
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="mt-8 inline-flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2 text-ink"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
        {isDark ? 'Light' : 'Dark'} mode
      </button>
    </main>
  );
}
