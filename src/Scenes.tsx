import { useRef, useState } from "react";
import { gsap } from "gsap";
import { cue } from "./Sound";
import { Playground } from "./Toys";
import { Model } from "./Model";
import auto from "./auto.webp";
import prince from "./prince.webp";
import resume from "./resume.pdf?url";
import cp from "./cp.webp";
import mark from "./mark.svg?inline";
export function Drawings() {
  return (
    <svg className="defs" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path d="M4 20 20 4M5 4h15v15" />
        </symbol>
        <symbol id="github" viewBox="0 0 24 24">
          <path d="M9 22v-3c-5 1.4-4-2.3-6-2.8m12 5.8v-3.8c0-1-.2-1.6-.8-2.2 3-.35 6.3-1.5 6.3-6.6 0-1.5-.45-2.6-1.35-3.6.15-.45.55-1.95-.15-3.8 0 0-1.1-.3-3.9 1.45a13 13 0 0 0-6.2 0C6.1 1.7 5 2 5 2c-.7 1.85-.3 3.35-.15 3.8C4 6.8 3.5 7.9 3.5 9.4c0 5.1 3.3 6.25 6.3 6.6-.6.6-.8 1.2-.8 2.2V19" />
        </symbol>
        <symbol id="linkedin" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            stroke="none"
            d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M5 9v10h3V9zm1.5-5.3a1.75 1.75 0 1 0 .01 3.5 1.75 1.75 0 0 0-.01-3.5M10 9v10h3.1v-5.2c0-3 3.3-3 3.3 0V19h3.1v-6c0-4.5-4.2-5.3-6.4-2.8V9Z"
            fillRule="evenodd"
          />
        </symbol>
        <symbol id="mail" viewBox="0 0 24 24">
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </symbol>
        <symbol id="bird" viewBox="0 0 44 20">
          <path
            fill="currentColor"
            d="M0 3Q13 2 21 12 32 -1 44 1 30 6 24 17L20 19Q12 8 0 3Z"
          />
        </symbol>
        <symbol id="rays" viewBox="0 0 40 40">
          <path
            d="M4 14 25 27M19 4l12 17M2 32l17 1"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="plane" viewBox="0 0 84 68">
          <path fill="var(--red)" d="M3 26 80 3 57 64 38 44 24 54 23 37Z" />
          <path d="m23 37 57-34-49 38-7 13m7-13 7 3M5 27 76 5" />
          <path fill="currentColor" d="M23 37 80 3 31 41 24 54Z" />
        </symbol>
      </defs>
    </svg>
  );
}
const stops = [
  ["home", "New Delhi", "Home"],
  ["about", "Hauz Khas", "About & skills"],
  ["projects", "Okhla", "Projects"],
  ["experience", "Rajiv Chowk", "Experience"],
  ["awards", "Chandni Chowk", "Awards"],
  ["contact", "Last stop", "Contact"],
];
export function Home() {
  const map = useRef<HTMLDialogElement>(null);
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="intro absolute z-[2] w-full text-center">
        <div className="hello hand flex items-center justify-center gap-[0.2em] text-metro">
          <svg>
            <use href="#rays" />
          </svg>
          Namaste, I’m
          <svg>
            <use href="#rays" />
          </svg>
        </div>
        <h1>
          Prince Gupta<span>.</span>
        </h1>
        <div className="role relative inline-block font-semibold">
          Full Stack Developer
          <svg
            className="underline"
            viewBox="0 0 300 19"
            preserveAspectRatio="none"
          >
            <path className="ink" d="M3 13Q123 -4 297 7Q154 5 47 17" />
          </svg>
        </div>
      </div>
      <svg className="flock" viewBox="0 0 190 120" aria-hidden="true">
        <use
          href="#bird"
          width="31"
          height="16"
          x="4"
          y="55"
          transform="rotate(-14 4 55)"
        />
        <use
          href="#bird"
          width="47"
          height="24"
          x="54"
          y="37"
          transform="rotate(10 54 37)"
        />
        <use
          href="#bird"
          width="24"
          height="12"
          x="128"
          y="11"
          transform="rotate(-12 128 11)"
        />
        <use
          href="#bird"
          width="24"
          height="12"
          x="91"
          y="81"
          transform="rotate(-7 91 81)"
        />
        <use href="#bird" width="17" height="9" x="136" y="59" />
      </svg>
      <svg className="flight sketch" viewBox="0 0 240 145" aria-hidden="true">
        <path
          className="trail"
          d="M4 127C106 148 172 54 119 58C76 60 116 150 186 52"
        />
        <use href="#plane" x="161" y="3" width="76" height="63" />
      </svg>
      <div className="scene" aria-hidden="true">
        <div className="skyline"></div>
        <div className="metro-note hand">
          Delhi Metro
          <svg className="sketch" viewBox="0 0 80 67">
            <path d="M3 3Q65 -1 60 60M47 46L60 62 75 49" />
          </svg>
        </div>
        <div className="train">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div className="bridge"></div>
      </div>
      <div className="platform flex items-center justify-between px-[var(--pad)]">
        <button
          className="city"
          aria-label="Open Delhi route map"
          onClick={() => {
            map.current?.showModal();
            cue("tap");
          }}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.7" />
          </svg>
          New Delhi, India <small>↗</small>
        </button>
        <dialog
          ref={map}
          aria-label="Portfolio route map"
          className="inspection route-map"
        >
          <button
            className="dismiss"
            aria-label="Close"
            onClick={() => map.current?.close()}
          >
            ×
          </button>
          <h3>
            My Delhi route<span>.</span>
          </h3>
          <ol>
            {stops.map(([link, stop, label]) => (
              <li key={link}>
                <a
                  onClick={() => {
                    cue("tap");
                    map.current?.close();
                  }}
                  href={"#" + link}
                >
                  {stop}
                  <small>{label}</small>
                </a>
              </li>
            ))}
          </ol>
        </dialog>
        <a className="explore" href="#about">
          Scroll to explore
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M12 2v20m-7-7 7 7 7-7" />
          </svg>
        </a>
        <div className="socials">
          <a href="https://github.com/princeimao" aria-label="GitHub">
            <svg className="icon">
              <use href="#github" />
            </svg>
          </a>
          <a href="https://linkedin.com/in/princeimao" aria-label="LinkedIn">
            <svg className="icon">
              <use href="#linkedin" />
            </svg>
          </a>
          <a href="mailto:prince.imao4@gmail.com" aria-label="Email Prince">
            <svg className="icon">
              <use href="#mail" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
function Rickshaw() {
  const drag = useRef({ start: 0, x: 0 });
  return (
    <button
      className="auto"
      aria-label="Drag the auto-rickshaw or tap to honk"
      onPointerDown={(e) => {
        const node = e.currentTarget;
        node.setPointerCapture(e.pointerId);
        gsap.killTweensOf(node);
        drag.current = {
          start: e.clientX,
          x: Number(gsap.getProperty(node, "x")),
        };
        cue("auto");
      }}
      onPointerMove={(e) => {
        const node = e.currentTarget;
        if (node.hasPointerCapture(e.pointerId))
          gsap.set(node, {
            x: Math.max(
              0,
              Math.min(
                innerWidth - node.offsetWidth,
                drag.current.x + e.clientX - drag.current.start,
              ),
            ),
          });
      }}
      onClick={(e) => {
        if (!e.detail) cue("auto");
        gsap.fromTo(
          e.currentTarget,
          { rotation: -3 },
          { rotation: 0, ease: "elastic.out", duration: 0.6 },
        );
      }}
    >
      <img draggable="false" alt="" src={auto} />
    </button>
  );
}

export function Experience() {
  const [flipped, turn] = useState(false);
  return (
    <section
      id="experience"
      className="page relative grid grid-cols-1 min-[761px]:grid-cols-2 items-center"
    >
      <div>
        <div className="station flex items-center gap-3 uppercase tracking-[0.085em] text-[#ac2a1e]">
          03 &nbsp; Rajiv Chowk
        </div>
        <h2>
          Experience<span>.</span>
        </h2>
        <figure className="postcard">
          <img
            loading="lazy"
            src={cp}
            alt="Auto-rickshaw in front of Connaught Place’s white colonnades"
          />
          <figcaption className="hand">Connaught Place, Delhi</figcaption>
        </figure>
      </div>
      <div className="ticket">
        <div className="stub flex items-center uppercase text-[#ac2a1e]">
          <img src={mark} alt="" />
          FEB 2024 — PRESENT
        </div>
        <div className="ticket-body" key={String(flipped)}>
          {flipped ? (
            <>
              <h3>Behind the scenes</h3>
              <p>
                I built a WordPress plugin that brings together data from
                Zapier, Airbnb and Booking.com. It saves about five hours of
                manual work a week.
              </p>
              <p>
                Moving the backend to managed hosting cut server response time
                by roughly 40%.
              </p>
            </>
          ) : (
            <>
              <h3>React Developer</h3>
              <strong>Analytical Brains Education Pvt. Ltd.</strong>
              <p>
                I maintain five production sites. Lazy loading, caching and
                asset optimization improved performance by 20%.
              </p>
              <p>
                Automating ten daily tasks with n8n, Zapier and language models
                saves the team about ten hours a week.
              </p>
            </>
          )}
        </div>
        <div className="ticket-actions flex items-center justify-between">
          <button
            onClick={() => {
              turn(!flipped);
              cue("ticket");
            }}
          >
            ↻ Flip ticket
          </button>
          <a href={resume} download="Prince-Gupta-Resume.pdf">
            Résumé ↓
          </a>
        </div>
        <div className="barcode" />
      </div>
      <Rickshaw />
    </section>
  );
}
export function Awards() {
  return (
    <section id="awards" aria-label="Achievements">
      <Playground badges />
    </section>
  );
}
export function Contact() {
  return (
    <section id="contact" className="relative text-center">
      <div className="station flex items-center gap-3 uppercase tracking-[0.085em]">
        05 &nbsp; Last stop
      </div>
      <h2>
        Let’s talk<span>.</span>
      </h2>
      <Model />
      <p className="hand">Tap to flip · Drag to spin</p>
      <a className="pill" href="mailto:prince.imao4@gmail.com">
        prince.imao4@gmail.com{" "}
        <svg className="icon">
          <use href="#arrow" />
        </svg>
      </a>
      <img src={prince} className="farewell" alt="" loading="lazy" />
      <footer className="flex items-center justify-between px-[var(--pad)]">
        <a href="https://github.com/princeimao">GitHub ↗</a>
        <a href="https://linkedin.com/in/princeimao">LinkedIn ↗</a>
        <a href={resume} download="Prince-Gupta-Resume.pdf">
          Résumé ↓
        </a>
        <a href="#home">Ride again ↑</a>
      </footer>
    </section>
  );
}
