import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const get = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
const header = get("header");
const menu = get("nav");
const toggle = get("#toggle");

function showMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.onclick = () => showMenu(!menu.classList.contains("open"));
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    showMenu(false);
    toggle.focus();
  }
});

const links = all("nav a");
const stations = all("section");
function updateStation() {
  header.classList.toggle("scrolled", scrollY > 12);
  const current =
    scrollY + innerHeight >= document.documentElement.scrollHeight - 1
      ? get("#contact")
      : stations
          .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.45)
          .pop();
  links.forEach((link) => {
    if (link.hash === "#" + current?.id)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
addEventListener("scroll", updateStation, { passive: true });
updateStation();

// Slide the crane along the gantry, lower the previous box and pick up the new one.
const buttons = all(".choices button");
const articles = all("article");
let current = 0;
let hoist;
function selectProject(index, first = false) {
  hoist?.kill();
  const previous = current;
  current = index;
  buttons.forEach((button, i) =>
    button.setAttribute("aria-pressed", String(index === i)),
  );
  function swap() {
    articles.forEach((card, i) => (card.hidden = i !== index));
    get(".door b").textContent =
      articles[index].querySelector("h3").textContent;
    get(".cargo").style.setProperty("--cargo", index ? "#245581" : "#bc3625");
  }
  if (!motion.matches) {
    swap();
    gsap.set(".load,.door,.crane,.hook,.inside", {
      clearProps: "transform,height,visibility,opacity",
    });
    get(".inside").inert = false;
    return;
  }
  const yard = get(".yard");
  const offset = (i) =>
    buttons[i].getBoundingClientRect().left +
    buttons[i].offsetWidth / 2 -
    innerWidth / 2;
  const drop = yard.clientHeight - 88 - buttons[0].offsetHeight;
  const scale = buttons[0].offsetWidth / get(".load").offsetWidth;
  const angle = innerWidth < 761 ? 94 : 114;
  get(".inside").inert = true;
  hoist = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    onComplete: () => {
      get(".inside").inert = false;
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
buttons.forEach(
  (button, i) =>
    (button.onclick = () => {
      if (get(".inside").getBoundingClientRect().top < header.offsetHeight)
        get(".yard").scrollIntoView({ block: "start" });
      selectProject(i, !hoist);
    }),
);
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

// Plot the pen route from measured section boundaries so it follows reflow.
const route = get(".route path");
const pen = get("#pen");
let length;
function plot() {
  const w = get(".journey").clientWidth;
  const x = w * 0.055;
  const bend = Math.min(x * 0.8, 50);
  let d =
    "M " +
    w * 0.5 +
    " 0 Q " +
    w * 0.45 +
    " 52 " +
    w * 0.28 +
    " 44 T " +
    x +
    " 120";
  for (const section of stations.slice(1)) {
    const y = section.offsetTop + section.offsetHeight * 0.5;
    d +=
      " Q " +
      (x - bend) +
      " " +
      (y - 190) +
      " " +
      x +
      " " +
      (y - 60) +
      " c " +
      [bend * 1.6, 155, -bend * 2, -5, 0, 36, bend, 34, -bend, 75, 0, 160].join(
        " ",
      );
  }
  d +=
    " Q " +
    x +
    " " +
    (get(".journey").offsetHeight - 110) +
    " " +
    w * 0.25 +
    " " +
    (get(".journey").offsetHeight - 102);
  route.setAttribute("d", d);
  length = route.getTotalLength();
  route.style.strokeDasharray = length;
}
plot();
ScrollTrigger.addEventListener("refreshInit", plot);
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from(".intro > *", {
    y: 18,
    opacity: 0,
    stagger: 0.09,
    duration: 0.65,
    ease: "power2.out",
  });
  gsap.from(".train", { xPercent: -40, duration: 1.85, ease: "power3.out" });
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
  gsap.to(".train", {
    x: () => innerWidth * 1.45,
    ease: "none",
    scrollTrigger: {
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: 0.55,
      invalidateOnRefresh: true,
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
  gsap.to(".steam path", {
    y: -7,
    opacity: 0.15,
    stagger: 0.35,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
  gsap.to(".spark path", {
    scale: 0.65,
    transformOrigin: "center",
    stagger: 0.25,
    duration: 1.1,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
  gsap.from(".post use", {
    x: -60,
    y: 95,
    opacity: 0,
    duration: 1.2,
    scrollTrigger: { trigger: "#contact", start: "top 85%" },
  });
  gsap.fromTo(
    ".metro-note",
    { clipPath: "inset(-55% 110% -240% -20%)" },
    { clipPath: "inset(-55% -130% -240% -20%)", duration: 0.85, delay: 1.1 },
  );
  const underline = get(".underline path");
  const writer = get(".writer");
  const total = underline.getTotalLength();
  gsap
    .timeline({ delay: 0.52 })
    .set(writer, { autoAlpha: 1 })
    .fromTo(
      underline,
      { strokeDasharray: total, strokeDashoffset: total },
      {
        strokeDashoffset: 0,
        duration: 0.92,
        ease: "power1.inOut",
        onUpdate() {
          const point = underline.getPointAtLength(total * this.ratio);
          gsap.set(writer, {
            left: (point.x / 300) * 103 - 1 + "%",
            top: 85 + (point.y / 19) * 45 + "%",
          });
        },
      },
    )
    .to(writer, { y: "-=15", autoAlpha: 0, duration: 0.22 });
  all(".sketch .ink").forEach((path) => {
    const size = path.getTotalLength();
    gsap.fromTo(
      path,
      { strokeDasharray: size, strokeDashoffset: size },
      {
        strokeDashoffset: 0,
        duration: 1,
        delay: 0.4,
        scrollTrigger: { trigger: path, start: "top 93%" },
      },
    );
  });
  for (const selector of [
    "figure",
    ".ticket",
    ".bio",
    "#experience > div:first-child",
    "#contact h2",
  ]) {
    gsap.from(selector, {
      y: 65,
      rotation: 0,
      opacity: 0,
      duration: 0.85,
      ease: "power2.out",
      scrollTrigger: { trigger: selector, start: "top 91%" },
    });
  }
  function trace({ progress }) {
    const p = route.getPointAtLength(length * progress);
    route.style.strokeDashoffset = length * (1 - progress);
    gsap.set(pen, {
      left: p.x,
      top: p.y,
      rotate: 25 + Math.sin(progress * 45) * 9,
    });
  }
  ScrollTrigger.create({
    trigger: ".journey",
    start: "top 72%",
    end: "bottom bottom",
    onUpdate: trace,
    onRefresh: trace,
  });
  return () => {
    route.style.strokeDashoffset = 0;
  };
});
motion.onchange = () => selectProject(current, true);
document.fonts.ready.then(() => ScrollTrigger.refresh());
