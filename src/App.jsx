import { MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Flagships from './components/sections/Flagships';
import Events from './components/sections/Events';
import Partners from './components/sections/Partners';
import Recognition from './components/sections/Recognition';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Flagships />
          <Events />
          <Partners />
          <Recognition />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
