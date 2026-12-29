import Matter from "matter-js";
import { useEffect, useRef, useState } from "react";
import { cue } from "./Sound";

const { Engine, Bodies, Body, Composite, Vector } = Matter;
const skills = [
  "React",
  "TypeScript",
  "Node.js",
  "Docker",
  "PostgreSQL",
  "AWS",
  "Redis",
  "AI agents",
  "GitHub",
  "GSAP",
];
const awards = [
  "Top 40|AMD Slingshot|2026",
  "Finalist|Google Prompt War|2026",
  "Top 30|Karnataka Police|Hackathon",
  "Finalist|Next Hack|2.0",
];

export function Playground({
  badges = false,
  active = true,
}: {
  badges?: boolean;
  active?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const controls = useRef({
    reset: () => {},
    reverse: () => {},
    brake: () => {},
  });
  const [reverse, setReverse] = useState(false);
  useEffect(() => {
    if (!active) return;
    const wrap = box.current!;
    const nodes = Array.from(wrap.querySelectorAll("button"));
    const engine = Engine.create({ enableSleeping: true });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0,
      h = 0,
      visible = false,
      raf = 0,
      time = 0,
      braking = 0,
      drag = -1;
    let bodies: Matter.Body[] = [];
    const paint = () =>
      bodies.forEach(({ position: p, angle }, i) => {
        nodes[i].style.transform =
          "translate(" +
          p.x +
          "px," +
          p.y +
          "px) translate(-50%,-50%) rotate(" +
          angle +
          "rad)";
      });
    function reset() {
      drag = -1;
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      if (!w || !h) return;
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      engine.gravity.y = 1;
      setReverse(false);
      const cols = badges ? (w < 720 ? 2 : 4) : w < 450 ? 2 : w < 810 ? 3 : 5;
      const rows = Math.ceil(nodes.length / cols);
      bodies = nodes.map((el, i) => {
        const x =
          (w *
            ((i % cols) +
              0.5 +
              (!badges && !reduce.matches ? Math.sin(i * 1.6) * 0.105 : 0))) /
          cols;
        const y = (h * (Math.floor(i / cols) + 0.5)) / rows;
        const opts = {
          isStatic: false,
          frictionAir: 0.012,
          restitution: 0.47,
          angle: Math.sin(i * 3.2 + 1) * 0.12,
        };
        return badges
          ? Bodies.circle(x, y, el.offsetWidth / 2, opts)
          : Bodies.rectangle(x, y, el.offsetWidth, el.offsetHeight, {
              ...opts,
              chamfer: { radius: 9 },
            });
      });
      if (badges || reduce.matches)
        bodies.forEach((body) => Body.setStatic(body, true));
      else
        bodies.forEach((b, i) =>
          Body.setVelocity(b, { x: Math.sin(1 + i * 2) * 2.5, y: 0 }),
        );
      const wall = (x: number, y: number, a: number, b: number) =>
        Bodies.rectangle(x, y, a, b, { isStatic: true });
      Composite.add(engine.world, [
        ...bodies,
        wall(w / 2, h + 60, w + 240, 120),
        wall(w / 2, -60, w + 240, 120),
        wall(-60, h / 2, 120, h),
        wall(w + 60, h / 2, 120, h),
      ]);
      paint();
    }
    function wake(i: number) {
      const b = bodies[i];
      Body.setStatic(b, false);
      Matter.Sleeping.set(b, false);
    }
    function kick(i: number) {
      wake(i);
      Body.setVelocity(bodies[i], {
        x: (i % 2 ? 1 : -1) * 4,
        y: -engine.gravity.y * 11,
      });
      Body.setAngularVelocity(bodies[i], 0.12);
    }
    controls.current = {
      reset() {
        reset();
        cue(badges ? "market" : "tap");
      },
      reverse() {
        engine.gravity.y *= -1;
        setReverse(engine.gravity.y < 0);
        bodies.forEach((_, i) => wake(i));
        cue("gravity");
      },
      brake() {
        bodies.forEach((b, i) => {
          wake(i);
          Body.setVelocity(b, { x: 13, y: -4 });
        });
        braking = performance.now() + 420;
        cue("brake");
      },
    };
    const unbind = nodes.map((node, i) => {
      let grab = { x: 0, y: 0 },
        last = { x: 0, y: 0 },
        v = { x: 0, y: 0 };
      node.onpointerdown = (e) => {
        if (drag !== -1) return;
        node.setPointerCapture(e.pointerId);
        drag = i;
        wake(i);
        Body.setStatic(bodies[i], true);
        last = { x: e.clientX, y: e.clientY };
        grab = Vector.sub(bodies[i].position, last);
        v = { x: 0, y: 0 };
      };
      node.onpointermove = (e) => {
        if (drag !== i || !node.hasPointerCapture(e.pointerId)) return;
        const p = { x: e.clientX, y: e.clientY };
        v = Vector.sub(p, last);
        last = p;
        const target = Vector.add(grab, p);
        const r = node.offsetWidth / 2,
          s = node.offsetHeight / 2;
        Body.setPosition(bodies[i], {
          x: Math.max(r, Math.min(w - r, target.x)),
          y: Math.max(s, Math.min(h - s, target.y)),
        });
        paint();
      };
      node.onlostpointercapture = () => {
        if (drag !== i) return;
        drag = -1;
        if (!v.x && !v.y) kick(i);
        else {
          wake(i);
          Body.setVelocity(
            bodies[i],
            Vector.mult(v, Math.min(1, 22 / Vector.magnitude(v))),
          );
          Body.setAngularVelocity(
            bodies[i],
            Math.min(0.24, Math.max(-0.24, v.x / 90)),
          );
        }
        cue(badges ? "badge" : "tap");
      };
      node.onclick = (e) => {
        if (!e.detail) {
          kick(i);
          cue(badges ? "badge" : "tap");
        }
      };
      return () => {
        node.onpointerdown =
          node.onpointermove =
          node.onlostpointercapture =
          node.onclick =
            null;
      };
    });
    function tick(now: number) {
      if (!visible) return;
      engine.gravity.x = now < braking ? 1.3 : 0;
      const dt = Math.min(32, now - time);
      time = now;
      if (bodies.some((b) => !b.isStatic && !b.isSleeping)) {
        Engine.update(engine, dt / 2);
        Engine.update(engine, dt / 2);
        paint();
      }
      raf = requestAnimationFrame(tick);
    }
    const view = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        time = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    reset();
    view.observe(wrap);
    const resize = new ResizeObserver(() => {
      if (w !== wrap.clientWidth || h !== wrap.clientHeight) reset();
    });
    resize.observe(wrap);
    reduce.addEventListener("change", reset);
    return () => {
      reduce.removeEventListener("change", reset);
      view.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
      unbind.forEach((fn) => fn());
      Engine.clear(engine);
    };
  }, [active, badges]);
  return (
    <div className={badges ? "market-games" : "play"}>
      <div className="panel">
        <b>{badges ? "Chandni Chowk · Awards" : "Tech stack"}</b>
        <small>
          {badges ? "Pull a badge off the wall" : "Drag & toss a skill"}
        </small>
      </div>
      <div ref={box} className="sandbox">
        {(badges ? awards : skills).map((title, i) => (
          <button
            key={title}
            aria-label={title.replaceAll("|", " ")}
            style={
              {
                "--paint": [
                  "#ba3427",
                  "#185178",
                  "#147265",
                  "#8b4822",
                  "#473875",
                ][i % 5],
              } as React.CSSProperties
            }
          >
            {title.split("|").map((line, j) => (
              <b key={j}>{line}</b>
            ))}
          </button>
        ))}
      </div>
      <div className="switches">
        {!badges && (
          <>
            <button
              onClick={() => controls.current.reverse()}
              aria-pressed={reverse}
            >
              {reverse ? "↓ Normal gravity" : "↑ Reverse gravity"}
            </button>
            <button onClick={() => controls.current.brake()}>Brake</button>
          </>
        )}
        <button onClick={() => controls.current.reset()}>Reset</button>
      </div>
    </div>
  );
}

export function Handle() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const node = ref.current!;
    let frame = 0,
      angle = 0,
      speed = 0,
      held = false;
    function swing() {
      if (!held) {
        speed = (speed - Math.sin(angle) * 0.021) * 0.978;
        angle += speed;
      }
      node.style.transform = "rotate(" + angle + "rad)";
      if (Math.abs(angle) + Math.abs(speed) > 0.002 && !held)
        frame = requestAnimationFrame(swing);
    }
    node.onpointerdown = (e) => {
      held = true;
      cancelAnimationFrame(frame);
      node.setPointerCapture(e.pointerId);
    };
    node.onpointermove = (e) => {
      if (!held) return;
      const r = node.parentElement!.getBoundingClientRect();
      angle = Math.max(
        -1.25,
        Math.min(1.25, (r.left + r.width / 2 - e.clientX) / 100),
      );
      swing();
    };
    node.onlostpointercapture = () => {
      held = false;
      speed = 0.045;
      cue("handle");
      swing();
    };
    node.onclick = (e) => {
      if (!e.detail) {
        cancelAnimationFrame(frame);
        angle = 0.85;
        cue("handle");
        swing();
      }
    };
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div className="strap">
      <button ref={ref} aria-label="Swing the Metro handle">
        <svg viewBox="0 0 80 165">
          <path d="M40 0V91" stroke="#392c24" strokeWidth="14" />
          <path d="M40 0V91" stroke="#cb3e29" strokeWidth="9" />
          <path
            d="M40 86L9 146Q5 155 19 155H61Q75 155 71 146Z"
            fill="none"
            stroke="#8f2014"
            strokeLinejoin="round"
            strokeWidth="13"
          />
          <path
            d="M40 86L9 146Q5 155 19 155H61Q75 155 71 146Z"
            fill="none"
            stroke="#ed4c32"
            strokeLinejoin="round"
            strokeWidth="7"
          />
        </svg>
      </button>
    </div>
  );
}
