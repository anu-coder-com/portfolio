import { createRoot } from "react-dom/client";
import { useLayoutEffect } from "react";
import { Header } from "./Header";
import { Projects } from "./Projects";
import { Home, About, Experience, Contact, Drawings } from "./Scenes";
import { animateJourney } from "./journey";
import "./style.css";

function Portfolio() {
  useLayoutEffect(animateJourney, []);
  return (
    <>
      <Drawings />
      <Header />
      <main>
        <Home />
        <div className="journey relative overflow-clip">
          <svg className="route sketch" aria-hidden="true">
            <path />
          </svg>
          <svg id="pen" viewBox="0 0 34 166" aria-hidden="true">
            <use href="#nib" />
          </svg>
          <About />
          <Projects />
          <Experience />
          <Contact />
        </div>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Portfolio />);
