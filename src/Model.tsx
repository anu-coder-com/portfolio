import { useEffect, useRef, useState } from "react";
import { cue } from "./Sound";

type Cargo = { name: string; color: string };
export function Model({ cargo }: { cargo?: Cargo }) {
  const mount = useRef<HTMLDivElement>(null);
  const rotate = useRef<() => void>(() => {});
  const [fallback, setFallback] = useState(true);
  const [back, setBack] = useState(false);
  useEffect(() => {
    const host = mount.current!;
    let done = false,
      dispose = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("./renderModel")
          .then(({ createModel }) => {
            if (done) return;
            const model = createModel(host, cargo);
            if (!model) return;
            setFallback(false);
            rotate.current = model.turn;
            dispose = model.dispose;
          })
          .catch(() => setFallback(true));
      },
      { rootMargin: "450px" },
    );
    observer.observe(host);
    return () => {
      done = true;
      observer.disconnect();
      dispose();
    };
  }, [cargo]);
  return (
    <button
      className="model"
      aria-label={cargo ? "Rotate shipping container" : "Flip Metro card"}
      onClick={(e) => {
        if (e.currentTarget.dataset.drag === "true" && e.detail) return;
        rotate.current();
        setBack(!back);
        cue("tap");
      }}
    >
      <div ref={mount} />
      {fallback && (
        <strong style={{ background: cargo?.color }}>
          {back
            ? cargo
              ? "PG • DELHI"
              : "prince.imao4@gmail.com"
            : (cargo?.name ?? "PRINCE GUPTA  /  METRO PASS")}
        </strong>
      )}
    </button>
  );
}
