import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cue } from "./Sound";

gsap.registerPlugin(ScrollTrigger);

export function animateJourney() {
  const scenes = gsap.context(() => {
    for (const [trigger, key] of [
      ["#experience", "auto"],
      ["#awards", "market"],
      ["#contact", "sunset"],
    ] as const) {
      ScrollTrigger.create({
        trigger,
        start: "top 60%",
        onEnter: () => cue(key),
        onEnterBack: () => cue(key),
      });
    }
  });
  const animations = gsap
    .matchMedia()
    .add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".intro > *", {
        y: 18,
        opacity: 0,
        stagger: 0.09,
        duration: 0.65,
        ease: "power2.out",
      });
      gsap.from(".train", {
        xPercent: -40,
        duration: 1.85,
        ease: "power3.out",
      });
      gsap.to(".train", {
        x: () => innerWidth * 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(".metro-note", {
        opacity: 0,
        y: -10,
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "+=80",
          scrub: true,
        },
      });
      gsap.to(".flock use", {
        y: -8,
        x: 5,
        rotation: 5,
        stagger: 0.34,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".flight use", {
        y: -8,
        x: 9,
        rotation: -6,
        transformOrigin: "center",
        repeat: -1,
        yoyo: true,
        duration: 2.6,
        ease: "sine.inOut",
      });
      gsap.to(".trail", {
        strokeDashoffset: -130,
        repeat: -1,
        duration: 8,
        ease: "none",
      });
      gsap.to(".explore svg", {
        y: 5,
        repeat: -1,
        yoyo: true,
        duration: 0.85,
        ease: "sine.inOut",
      });
      const followX = gsap.quickTo(".flight", "x", { duration: 0.65 });
      const followY = gsap.quickTo(".flight", "y", { duration: 0.65 });
      function follow(e: PointerEvent) {
        followX((e.clientX / innerWidth - 0.5) * 55);
        followY((e.clientY / innerHeight - 0.5) * 42);
      }
      const home = document.querySelector<HTMLElement>("#home")!;
      home.addEventListener("pointermove", follow);
      gsap.from(".postcard", {
        rotationY: -55,
        rotationZ: 8,
        transformPerspective: 900,
        scrollTrigger: {
          trigger: "#experience",
          start: "top 85%",
          end: "center center",
          scrub: 0.5,
        },
      });
      gsap.from(".ticket", {
        y: 80,
        opacity: 0,
        scrollTrigger: { trigger: ".ticket", start: "top 90%" },
      });
      gsap.to(".auto", {
        x: () => innerWidth * 0.25,
        duration: 2.4,
        ease: "power2.out",
        scrollTrigger: { trigger: ".auto", start: "top 98%", once: true },
      });
      gsap.from(".farewell", {
        x: -70,
        opacity: 0,
        scrollTrigger: {
          trigger: "#contact",
          start: "top 80%",
          end: "bottom bottom",
          scrub: 0.4,
        },
      });
      return () => home.removeEventListener("pointermove", follow);
    });
  let active = true;
  document.fonts.ready.then(() => {
    if (active) ScrollTrigger.refresh();
  });
  return () => {
    active = false;
    scenes.revert();
    animations.revert();
  };
}
