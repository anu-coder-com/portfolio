import { useLayoutEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function get<T extends Element = HTMLElement>(selector: string) {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error("Missing scene element " + selector);
  return element;
}

export const projects = [
  {
    name: "Kairo",
    color: "#bc3625",
    title: "Cloud-based AI coding agent",
    description:
      "Connect a GitHub repo, bring your own model and start coding from any device. Each session runs in an isolated Docker workspace.",
    tools: "TypeScript · Node.js · Redis · BullMQ",
    demo: "https://kairo-agent-rust.vercel.app/",
    source: "https://github.com/princeimao/kairo",
  },
  {
    name: "Sparq",
    color: "#245581",
    title: "Conversational commerce platform",
    description:
      "A storefront inside WhatsApp. Customers browse a catalog, check availability, book appointments and pay in one conversation.",
    tools: "React · Node.js · PostgreSQL · WhatsApp API",
    demo: "https://sparq-frontend.vercel.app/",
    source: "https://github.com/princeimao/sparq",
  },
];

export function Projects() {
  const [selected, setSelected] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const [busy, setBusy] = useState(false);
  const project = projects[displayed];
  const choose = useRef<(i: number) => void>(() => {});
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const buttons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".choices button"),
    );
    let current = 0;
    let hoist: gsap.core.Timeline | undefined;
    function selectProject(index: number, first = false) {
      hoist?.kill();
      const previous = current;
      current = index;
      setSelected(index);
      const swap = () => setDisplayed(index);
      if (!motion.matches) {
        swap();
        gsap.set(".load,.door,.crane,.hook,.inside", {
          clearProps: "transform,height,visibility,opacity",
        });
        setBusy(false);
        return;
      }
      const yard = get(".yard");
      const offset = (i: number) =>
        buttons[i].getBoundingClientRect().left +
        buttons[i].offsetWidth / 2 -
        innerWidth / 2;
      const drop = yard.clientHeight - 88 - buttons[0].offsetHeight;
      const scale = buttons[0].offsetWidth / get(".load").offsetWidth;
      const angle = innerWidth < 761 ? 94 : 114;
      setBusy(true);
      hoist = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onComplete: () => {
          setBusy(false);
        },
      });
      if (!first) {
        hoist
          .to(".door", { rotationY: 0, duration: 0.32 })
          .to(".load", {
            x: offset(previous),
            y: drop,
            scale,
            autoAlpha: 0,
            duration: 0.45,
          })
          .to(
            ".crane",
            { x: offset(previous), height: 88 + drop, duration: 0.45 },
            "<",
          )
          .to(".hook", { scaleX: scale, duration: 0.45 }, "<")
          .to(".crane", { height: 100, duration: 0.26 })
          .to(".crane", { x: offset(index), duration: 0.35 });
      } else {
        hoist
          .set(".door", { rotationY: 0 })
          .set(".crane", { x: offset(index) })
          .set(".hook", { scaleX: scale });
      }
      hoist
        .call(swap)
        .set(".load", { x: offset(index), y: drop, scale, autoAlpha: 0 })
        .to(".crane", { height: 88 + drop, duration: 0.38 })
        .to(".load", { autoAlpha: 1, duration: 0.1 })
        .to(".load", { x: 0, y: 0, scale: 1, duration: 0.73 }, "<")
        .to(".crane", { x: 0, height: 88, duration: 0.73 }, "<")
        .to(".hook", { scaleX: 1, duration: 0.73 }, "<")
        .to(".door", {
          rotationY: (i) => (i ? angle : -angle),
          duration: 0.64,
          ease: "power2.out",
        });
    }

    choose.current = (i) => {
      if (
        get(".inside").getBoundingClientRect().top < get("header").offsetHeight
      )
        get(".yard").scrollIntoView({ block: "start" });
      selectProject(i, !hoist);
    };
    const scene = gsap.context(() => {
      if (motion.matches) {
        gsap.set(".door", { rotationY: 0 });
        ScrollTrigger.create({
          trigger: ".yard",
          start: "top 78%",
          once: true,
          onEnter: () => {
            if (!hoist) selectProject(0, true);
          },
        });
      }
    });
    function updateMotion() {
      selectProject(current, true);
    }
    motion.addEventListener("change", updateMotion);
    return () => {
      motion.removeEventListener("change", updateMotion);
      hoist?.kill();
      scene.revert();
    };
  }, []);
  return (
    <section id="projects" className="relative text-center">
      <div className="station flex items-center gap-3 uppercase tracking-[0.085em] text-[#ac2a1e]">
        02 &nbsp; Okhla
      </div>
      <h2>
        Selected projects<span>.</span>
      </h2>
      <div className="yard">
        <div className="crane" aria-hidden="true">
          <div className="cable"></div>
          <div className="hook"></div>
        </div>
        <div className="load">
          <div
            className="cargo"
            style={{ "--cargo": project.color } as React.CSSProperties}
          >
            <div className="inside" aria-live="polite" inert={busy}>
              <article>
                <h3>{project.name}</h3>
                <strong>{project.title}</strong>
                <p>{project.description}</p>
                <small>{project.tools}</small>
                <a href={project.demo}>Live demo ↗</a>
                <a href={project.source}>GitHub ↗</a>
              </article>
            </div>{" "}
            <div className="door left" aria-hidden="true">
              <b>{project.name}</b>
            </div>
            <div className="door right" aria-hidden="true"></div>
          </div>
        </div>
        <div
          className="choices absolute bottom-0 flex w-full justify-center gap-[18px]"
          role="group"
          aria-label="Select project"
        >
          {projects.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={selected === i}
              onClick={() => choose.current(i)}
            >
              <small>0{i + 1}</small>
              {name}
            </button>
          ))}
        </div>
        <div className="hand hint">
          Pick a container
          <svg className="sketch" viewBox="0 0 114 72">
            <path
              className="ink"
              d="M109 2Q104 51 60 45C22 38 71 10 63 44Q53 76 5 53L23 48M5 53L16 69"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
