import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import FloatingOrbs from "./components/FloatingOrbs";
import MouseEffects from "./components/MouseEffects";
import useScrollReveal from "./hooks/useScrollReveal";
import useCursorHover from "./hooks/useCursorHover";
import "./App.css";

export default function App() {
  useScrollReveal();
  useCursorHover();

  return (
    <>
      <FloatingOrbs />
      <MouseEffects />
      <div className="app">
        <Sidebar />
        <main className="main">
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>
    </>
  );
}
