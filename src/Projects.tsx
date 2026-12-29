import { cue } from "./Sound";
import { Model } from "./Model";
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
    steps: [
      "Connect a GitHub repository",
      "Provision an isolated Docker workspace",
      "Stream the coding agent’s output",
    ],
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
    steps: [
      "Browse a catalog in WhatsApp",
      "Check availability and book",
      "Pay in the same conversation",
    ],
    color: "#245581",
    title: "Conversational commerce platform",
    description:
      "A storefront inside WhatsApp. Customers browse a catalog, check availability, book appointments and pay in one conversation.",
    tools: "React · Node.js · PostgreSQL · WhatsApp API",
    demo: "https://sparq-frontend.vercel.app/",
    source: "https://github.com/princeimao/sparq",
  },

  {
    name: "Nexa",
    color: "#93601a",
    title: "Multilingual civic intelligence",
    description:
      "A resident reports a local issue by phone or WhatsApp. Nexa turns the message into a structured report that public teams can act on.",
    tools: "React · Express · PostgreSQL · Prisma",
    source: "https://github.com/princeimao/nexa",
    demo: "https://nexa-ochre-nine.vercel.app",
    steps: [
      "Send a voice report",
      "Identify language and location",
      "Surface local issues for policymakers",
    ],
  },
  {
    name: "Convoy",
    color: "#146655",
    title: "Road trip copilot",
    description:
      "Groups travelling in separate cars share a live map. An AI copilot spots when the group splits up and sends updates to the travellers.",
    tools: "React Native · Expo · TypeScript · Google Maps",
    source: "https://github.com/princeimao/convoy",
    steps: [
      "Create a trip for the group",
      "Track vehicles on a shared map",
      "Send alerts to separated drivers",
    ],
  },
  {
    name: "Agora",
    color: "#63488c",
    title: "AI interview simulator",
    description:
      "Turn a job description into a multi-round interview. Practise live with adaptive video interviewers and review your scores after each round.",
    tools: "Agora RTC · Gemini · TypeScript",
    source: "https://github.com/princeimao/malevolent-labs",
    steps: [
      "Add a job description",
      "Join a mock video interview",
      "Review feedback by skill",
    ],
  },
  {
    name: "Code Ladder",
    color: "#904124",
    title: "Coding practice platform",
    description:
      "Choose a programming problem, write a solution in the browser and send it to a code judge for feedback.",
    tools: "TypeScript · Next.js · Node.js",
    source: "https://github.com/princeimao/code-ladder",
    demo: "https://code-ladder-navy.vercel.app",
    steps: [
      "Choose a challenge",
      "Submit your code",
      "Review the judge’s results",
    ],
  },
];

export function Projects() {
  const [cursor, setCursor] = useState(0);
  const [aiming, setAiming] = useState(false);
  const [inspect, setInspect] = useState(false);
  const [selected, setSelected] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const [busy, setBusy] = useState(false);
  const project = projects[displayed];
  const aim = useRef<(index: number) => void>(() => {});
  const choose = useRef<(i: number) => void>(() => {});
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const buttons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".choices button"),
    );
    let current = 0;
    let hoist: gsap.core.Timeline | undefined;
    const yard = get(".yard");
    const offset = (i: number) =>
      buttons[i].getBoundingClientRect().left +
      buttons[i].offsetWidth / 2 -
      yard.getBoundingClientRect().left -
      yard.clientWidth / 2;
    const drop = (i: number) =>
      buttons[i].getBoundingClientRect().top -
      yard.getBoundingClientRect().top -
      96;
    const scale = () => buttons[0].offsetWidth / get(".load").offsetWidth;
    let parked = false;
    aim.current = (index) => {
      cue("move");
      setCursor(index);
      setAiming(true);
      if (!motion.matches) {
        gsap.set(".crane", { x: offset(index) });
        gsap.set(".hook", { scaleX: scale() });
        return;
      }
      hoist?.kill();
      setBusy(true);
      const tl = (hoist = gsap.timeline({
        defaults: { ease: "power2.inOut" },
      }));
      if (parked)
        tl.set(".load", { autoAlpha: 0 }).set(".hook", { scaleX: scale() });
      if (!parked)
        tl.to(".door", { rotationY: 0, duration: 0.22 })
          .to(".load", {
            scale: scale(),
            autoAlpha: 0,
            y: drop(current),
            x: offset(current),
            duration: 0.36,
          })
          .to(".hook", { scaleX: scale(), duration: 0.36 }, "<")
          .to(
            ".crane",
            { height: 88 + drop(current), x: offset(current), duration: 0.36 },
            "<",
          );
      tl.to(".crane", { height: 118, x: offset(index), duration: 0.32 }).to(
        ".hook",
        { rotation: 6, yoyo: true, repeat: 1, duration: 0.17 },
        "<",
      );
      parked = true;
    };
    function selectProject(index: number, first = false) {
      hoist?.kill();
      const previous = current;
      setCursor(index);
      setAiming(false);
      if (parked) {
        first = true;
        parked = false;
      }
      gsap.set(".hook,.load", { rotation: 0 });
      cue("lift");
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
      const size = scale();
      const angle = innerWidth < 761 ? 94 : 114;
      setBusy(true);
      hoist = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onComplete: () => {
          setBusy(false);
          if (
            yard.getBoundingClientRect().bottom > 0 &&
            yard.getBoundingClientRect().top < innerHeight
          )
            cue("lock");
        },
      });
      if (!first) {
        hoist
          .to(".door", { rotationY: 0, duration: 0.32 })
          .to(".load", {
            x: offset(previous),
            y: drop(previous),
            scale: size,
            autoAlpha: 0,
            duration: 0.45,
          })
          .to(
            ".crane",
            {
              x: offset(previous),
              height: 88 + drop(previous),
              duration: 0.45,
            },
            "<",
          )
          .to(".hook", { scaleX: size, duration: 0.45 }, "<")
          .to(".crane", { height: 100, duration: 0.26 })
          .to(".crane", { x: offset(index), duration: 0.35 });
      } else {
        hoist
          .set(".door", { rotationY: 0 })
          .set(".crane", { x: offset(index) })
          .set(".hook", { scaleX: size });
      }
      hoist
        .call(swap)
        .set(".load", {
          x: offset(index),
          y: drop(index),
          scale: size,
          autoAlpha: 0,
        })
        .to(".crane", { height: 88 + drop(index), duration: 0.38 })
        .to(".load", { autoAlpha: 1, duration: 0.1 })
        .to(".load", { x: 0, y: 0, scale: 1, duration: 0.58 }, "<")
        .fromTo(
          ".load",
          { rotation: index < 3 ? -3 : 3 },
          {
            rotation: 0,
            duration: 0.58,
            ease: "back.out(2.6)",
            immediateRender: false,
          },
          "<",
        )
        .to(".crane", { x: 0, height: 88, duration: 0.58 }, "<")
        .to(".hook", { scaleX: 1, duration: 0.58 }, "<")
        .to(".door", {
          rotationY: (i) => (i ? angle : -angle),
          duration: 0.44,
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
    <section
      id="projects"
      aria-label="Project crane"
      className="relative text-center"
      onKeyDown={(e) => {
        if (inspect) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          aim.current((cursor + (e.key === "ArrowLeft" ? 5 : 1)) % 6);
        }
        if (e.key === "ArrowDown") {
          e.preventDefault();
          choose.current(cursor);
        }
      }}
    >
      <div className="station flex items-center gap-3 uppercase tracking-[0.085em] text-[#ac2a1e]">
        02 &nbsp; Okhla
      </div>
      <h2>
        Selected projects<span>.</span>
      </h2>
      <div className="controls">
        <button
          aria-label="Move crane left"
          onClick={() => aim.current((cursor + 5) % 6)}
        >
          ←
        </button>
        <button onClick={() => choose.current(cursor)}>
          ↓ Grab {projects[cursor].name}
        </button>
        <button
          aria-label="Move crane right"
          onClick={() => aim.current((cursor + 1) % 6)}
        >
          →
        </button>
      </div>
      <div className="yard">
        {aiming && busy && (
          <div className="target">
            <small>READY TO LIFT</small>
            <h3>{projects[cursor].name}</h3>
            <button className="pill" onClick={() => choose.current(cursor)}>
              Grab container ↓
            </button>
          </div>
        )}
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
                {project.demo && <a href={project.demo}>Live demo ↗</a>}
                <a href={project.source}>GitHub ↗</a>
                <button className="inspect" onClick={() => setInspect(true)}>
                  Inspect 3D ↗
                </button>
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
              aria-pressed={(aiming ? cursor : selected) === i}
              style={{ "--cargo": projects[i].color } as React.CSSProperties}
              onClick={() => choose.current(i)}
            >
              <small>0{i + 1}</small>
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="yard-help">
        Pick a container or use ← → to aim and ↓ to grab.
      </p>
      {inspect && (
        <Inspection project={project} close={() => setInspect(false)} />
      )}
    </section>
  );
}
function Inspection({
  project,
  close,
}: {
  project: (typeof projects)[number];
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  useLayoutEffect(() => {
    dialog.current!.showModal();
    cue("lock");
  }, []);
  return (
    <dialog
      ref={dialog}
      className="inspection"
      onClose={close}
      aria-label={project.name + " project walkthrough"}
    >
      <button
        className="dismiss"
        aria-label="Close"
        onClick={() => dialog.current?.close()}
      >
        ×
      </button>
      <h3>{project.name}</h3>
      <Model cargo={project} />
      <small>Drag to rotate · Step {step + 1}/3</small>
      <p>{project.steps[step]}</p>
      <button
        className="pill"
        onClick={() => {
          cue("move");
          setStep((step + 1) % 3);
        }}
      >
        {step === 2 ? "Replay ↺" : "Next step →"}
      </button>
    </dialog>
  );
}
