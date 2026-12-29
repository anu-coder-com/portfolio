import { createRoot } from "react-dom/client";
import { useLayoutEffect } from "react";
import { Header } from "./Header";
import { Projects } from "./Projects";
import { Home, Awards, Experience, Contact, Drawings } from "./Scenes";
import { animateJourney } from "./journey";
import { Station } from "./Station";
import "./style.css";
import "./ride.css";

function Portfolio() {
  useLayoutEffect(animateJourney, []);
  return (
    <>
      <Drawings />
      <Header />
      <main>
        <Home />
        <Station />
        <Projects />
        <Experience />
        <Awards />
        <Contact />
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Portfolio />);
