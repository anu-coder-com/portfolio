import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cue } from "./Sound";
import prince from "./prince.webp";
import { Playground, Handle } from "./Toys";

gsap.registerPlugin(ScrollTrigger);
const frames = Object.values(
  import.meta.glob<string>("./frames/*.webp", {
    eager: true,
    import: "default",
  }),
);
export function Station() {
  const root = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState(0);
  const [reduced, setReduced] = useState(false);
  useLayoutEffect(() => {
    const section = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      setReduced(true);
      setPhase(0);
      return () => setReduced(false);
    });
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const panels = Array.from(section.querySelectorAll("canvas"));
        const sheets: HTMLImageElement[] = [];
        let last = -1,
          target = 0;
        function draw() {
          const img = sheets[Math.floor(target / 8)];
          if (last === target || !img?.naturalWidth) return;
          const x = (target % 2) * 1280,
            y = Math.floor((target % 8) / 2) * 720;
          panels.forEach((panel, i) =>
            panel
              .getContext("2d")!
              .drawImage(img, x + i * 640, y, 640, 720, 0, 0, 640, 720),
          );
          last = target;
        }
        const load = new IntersectionObserver(
          (entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            frames.forEach((url) => {
              const image = new Image();
              sheets.push(image);
              image.onload = draw;
              image.src = url;
            });
            load.disconnect();
          },
          { rootMargin: "1400px" },
        );
        load.observe(section);
        const film = { frame: 0 };
        let step = -1;
        const notify = ScrollTrigger.create({
          trigger: section,
          start: "top 55%",
          onEnter: () => cue("platform"),
        });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: () =>
              "top " + document.querySelector("header")!.offsetHeight,
            end: "bottom bottom",
            scrub: 0.23,
            invalidateOnRefresh: true,
          },
          onUpdate() {
            const p = this.time();
            const next = p < 0.37 ? 0 : p < 0.66 ? 1 : p < 0.87 ? 2 : 3;
            if (next !== step) {
              if (
                next > step &&
                next !== 0 &&
                section.getBoundingClientRect().bottom > 0
              )
                cue((["platform", "train", "doors", "coach"] as const)[next]);
              step = next;
              setPhase(step);
            }
          },
        });
        tl.to(".crowd,.commuter", { filter: "grayscale(1)", duration: 0.13 }, 0)
          .to(
            ".commuter",
            {
              xPercent: (i) => (i ? 110 : -110),
              duration: 0.145,
              ease: "power1.in",
            },
            0,
          )
          .to(
            ".platform-view",
            { scale: 1.16, transformOrigin: "50% 56%", duration: 0.36 },
            0,
          )
          .from(
            ".identity",
            { xPercent: -15, opacity: 0, duration: 0.07 },
            0.045,
          )
          .from(".pointer-note", { opacity: 0, y: -20, duration: 0.05 }, 0.11)
          .to(".identity,.pointer-note", { opacity: 0, duration: 0.045 }, 0.32)
          .fromTo(
            ".arrival",
            { xPercent: -101 },
            { xPercent: 0, duration: 0.11 },
            0.36,
          )
          .to(
            film,
            {
              frame: 47,
              duration: 0.2,
              onUpdate() {
                target = Math.round(film.frame);
                draw();
              },
            },
            0.46,
          )
          .set(".platform-view", { visibility: "hidden" }, 0.49)
          .to(
            ".arrival canvas:first-child",
            { xPercent: -101, duration: 0.15, ease: "power2.inOut" },
            0.66,
          )
          .to(
            ".arrival canvas:last-child",
            { xPercent: 101, duration: 0.15, ease: "power2.inOut" },
            0.66,
          )
          .from(".coach-wall", { scale: 0.92, duration: 0.2 }, 0.65)
          .to(".onboard", { yPercent: 15, opacity: 0, duration: 0.06 }, 0.816)
          .from(".coach-games", { autoAlpha: 0, duration: 0.06 }, 0.87)
          .to({}, { duration: 0.07 }, 0.93);
        return () => {
          notify.kill();
          load.disconnect();
          sheets.forEach((img) => (img.onload = null));
          tl.scrollTrigger?.kill();
        };
      },
      section,
    );
    return () => mm.revert();
  }, []);
  function seek(progress: number) {
    const el = root.current!,
      bar = document.querySelector("header")!.offsetHeight;
    window.scrollTo({
      top:
        scrollY +
        el.getBoundingClientRect().top -
        bar +
        (el.offsetHeight - innerHeight + bar) * progress,
      behavior: "smooth",
    });
  }
  return (
    <section id="about" ref={root}>
      <div className="stage">
        <div className="coach-wall" />
        <img src={prince} alt="" className="onboard" />
        <div className="platform-view">
          <div className="crowd" />
          <img
            onClick={() => {
              if (!reduced) seek(0.23);
            }}
            className="traveller"
            src={prince}
            alt="Illustration of Prince in a red hoodie among the Hauz Khas commuters"
          />
        </div>
        <div className="commuter commuter-left" aria-hidden="true">
          <div />
        </div>
        <div className="commuter commuter-right" aria-hidden="true">
          <div />
        </div>
        <div className="pointer-note hand">
          Yep, that’s me!
          <svg viewBox="0 0 94 60" className="sketch">
            <path d="M90 2Q89 56 6 53L25 39M6 53L29 59" />
          </svg>
        </div>
        <div className="identity">
          <div className="station">01 / Hauz Khas</div>
          <h2>
            I’m Prince<span>.</span>
          </h2>
          <p>
            A full stack developer from Delhi. I build web apps, AI agents and
            tools that take repetitive work off people’s hands.
          </p>
        </div>
        <div className="arrival" aria-hidden="true">
          <canvas width="640" height="720" />
          <canvas width="640" height="720" />
        </div>
        {!reduced && phase < 3 && (
          <div className="boarding">
            {phase === 0 && (
              <button onClick={() => seek(0.21)}>Find Prince</button>
            )}
            <button
              onClick={() =>
                seek(phase === 0 ? 0.61 : phase === 1 ? 0.78 : 0.99)
              }
            >
              {["Call train →", "Open doors ↔", "Step inside →"][phase]}
            </button>
            {phase === 0 && (
              <button onClick={() => seek(0.99)}>Skip to skills ↓</button>
            )}
          </div>
        )}
        <div className="coach-games" inert={!reduced && phase !== 3}>
          <Playground active={phase === 3 || reduced} />
          <Handle />
          <a
            href="#projects"
            className="next-stop"
            onClick={() => cue("doors")}
          >
            Next stop · Okhla ↓
          </a>
        </div>
      </div>
    </section>
  );
}
