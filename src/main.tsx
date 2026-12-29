import { isWallet } from "./routes";
import { lazy, Suspense, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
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
