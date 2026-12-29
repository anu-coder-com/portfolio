import { isWallet } from "./routes";
import { lazy, Suspense, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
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

const Wallet = lazy(() => import("./Wallet"));
if (isWallet) {
  document.body.classList.add("wallet-page");
  document.title = "Digital Wallet — Prince Gupta";
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", "#0c0d10");
}
createRoot(document.getElementById("root")!).render(
  isWallet ? (
    <>
      <Drawings />
      <Header />
      <Suspense fallback={<main role="status">Loading wallet…</main>}>
        <Wallet />
      </Suspense>
    </>
  ) : (
    <Portfolio />
  ),
);
