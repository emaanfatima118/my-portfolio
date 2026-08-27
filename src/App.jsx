import { CustomCursor } from './components/CustomCursor.jsx';
import { ScrollProgress } from './components/ScrollProgress.jsx';
import { Nav } from './components/Nav.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Experience } from './components/Experience.jsx';
import { Stack } from './components/Stack.jsx';
import { Projects } from './components/Projects.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Stack />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
