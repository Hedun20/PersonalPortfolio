import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import './portfolio.css';

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">Skip to selected work</a>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  );
}
