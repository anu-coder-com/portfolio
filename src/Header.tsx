import { isWallet, homePath, walletPath } from "./routes";
import { Sound } from "./Sound";
import { useEffect, useRef, useState } from "react";

const stops = ["Home", "About", "Projects", "Experience", "Awards"];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isWallet) return;
    const stations = Array.from(document.querySelectorAll("main section"));
    function track() {
      setScrolled(window.scrollY > 12);
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      const current = stations
        .filter(
          (section) =>
            section.getBoundingClientRect().top < window.innerHeight * 0.45,
        )
        .pop();
      setActive(atEnd ? "contact" : (current?.id ?? "home"));
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function close(event: MouseEvent) {
      if (
        event.target instanceof Node &&
        !toggle.current?.contains(event.target)
      )
        setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 flex items-center justify-between px-[var(--pad)] ${scrolled ? "scrolled" : ""}`}
    >
      <div className="brand">
        <a href={homePath + "#home"} className="logo" aria-label="Prince Gupta home">
          PG<span>.</span>
        </a>
        {!isWallet && <Sound />}
      </div>
      <nav id="menu" className={open ? "open" : ""}>
        {stops.map((stop) => {
          const id = stop.toLowerCase();
          return (
            <a
              key={id}
              className="relative py-2"
              href={homePath + "#" + id}
              aria-current={!isWallet && active === id ? "location" : undefined}
            >
              {stop}
            </a>
          );
        })}
        <a
          className="relative py-2"
          href={walletPath}
          aria-current={isWallet ? "page" : undefined}
        >
          Wallet
        </a>
      </nav>
      <a className="pill" href={homePath + "#contact"}>
        Let’s talk{" "}
        <svg className="icon">
          <use href="#arrow" />
        </svg>
      </a>
      <button
        ref={toggle}
        id="toggle"
        aria-controls="menu"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        <b />
        <b />
      </button>
    </header>
  );
}
