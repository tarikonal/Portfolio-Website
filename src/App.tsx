import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { useScrollProgress } from "./hooks/useScrollProgress";
import "./styles/layout.css";

export default function App() {
  const progress = useScrollProgress();

  return (
    <>
      <div className="progress-bar" style={{ width: `${progress}%` }} />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
