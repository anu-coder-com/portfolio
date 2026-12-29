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
        <symbol id="nib" viewBox="0 0 34 166">
          <path fill="#222" d="M6 108V13Q6 0 17 0T28 13V108L23 138H11Z" />
          <path
            stroke="#c2b297"
            strokeWidth="3"
            fill="none"
            d="M6 59H28M7 68H27M11 136H23M17 11V47"
          />
          <path
            fill="#caa65a"
            stroke="#281e12"
            d="M11 138 6 147 17 165 28 147 23 138Z M17 146V165"
          />
          <path stroke="#777" strokeWidth="2" d="M10 18V54M10 73V107" />
        </symbol>
      </defs>
    </svg>
  );
}
export function Home() {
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
          <svg className="writer" viewBox="0 0 34 166" aria-hidden="true">
            <use href="#nib" />
          </svg>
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
        <div className="city">
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.7" />
          </svg>
          New Delhi, India
        </div>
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
export function About() {
  return (
    <section
      id="about"
      className="page relative grid grid-cols-1 min-[761px]:grid-cols-2 items-center"
    >
      <figure>
        <img
          src={cp}
          alt="A green and yellow auto-rickshaw outside the colonnades of Connaught Place"
          width="1536"
          height="1024"
        />
        <figcaption className="hand">Connaught Place, Delhi</figcaption>
        <svg className="sketch" viewBox="0 0 80 80" aria-hidden="true">
          <path
            className="ink"
            d="M35 68Q-18 32 12 18Q27 11 35 33Q50 -6 67 13Q84 35 35 68Z"
          />
        </svg>
      </figure>
      <div className="bio">
        <svg className="chai sketch" viewBox="0 0 108 128" aria-hidden="true">
          <g className="steam">
            <path d="M40 40C28 26 53 24 36 8" />
            <path d="M55 36C44 22 70 23 56 3" />
            <path d="M69 42C57 32 79 27 70 17" />
          </g>
          <path
            d="M29 99Q-6 103 6 112Q42 129 93 112Q109 102 84 99M15 54Q11 112 45 109Q84 114 83 53C86 39 16 42 15 54Z"
            fill="var(--paper)"
          />
          <path d="M83 60C113 41 113 88 77 90L79 83C99 84 109 53 83 68ZM15 54C17 67 81 67 83 53M23 70Q25 91 34 96M29 75L31 83" />
          <path
            d="M22 59Q46 45 78 58Q52 69 22 59"
            fill="var(--red)"
            strokeWidth="1.5"
          />
        </svg>
        <div className="station flex items-center gap-3 uppercase tracking-[0.085em] text-[#ac2a1e]">
          01 &nbsp; Rajiv Chowk
        </div>
        <h2>
          About me<span>.</span>
        </h2>
        <p>
          I’m Prince, a full stack developer from Delhi. I’ve spent over two
          years building React apps and automating the repetitive parts of
          people’s jobs.
        </p>
        <p>
          I like making complex tools feel simple. Two of my favorites let you
          fix code from your phone and run a shop from a WhatsApp chat.
        </p>
        <div className="skills">
          React · TypeScript · Node.js · PostgreSQL · Docker · AWS
        </div>
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section
      id="experience"
      className="page relative grid grid-cols-1 min-[761px]:grid-cols-2 items-center"
    >
      <div>
        <div className="station flex items-center gap-3 uppercase tracking-[0.085em] text-[#ac2a1e]">
          03 &nbsp; New Delhi
        </div>
        <h2>
          Experience<span>.</span>
        </h2>
        <p className="hand">
          Off the clock
          <svg className="spark sketch" viewBox="0 0 88 80" aria-hidden="true">
            <path d="M25 77Q23 47 1 42Q23 42 26 10Q26 44 48 43Q24 50 25 77Z" />
            <path d="M64 42Q62 25 48 22Q61 20 65 2Q64 22 82 24Q67 27 64 42Z" />
            <path d="M66 75Q64 62 55 60Q65 59 67 47Q68 58 79 60Q68 62 66 75Z" />
          </svg>
        </p>
        <ul className="awards list-none p-0 text-[0.88em]">
          <li>Top 40 · AMD Slingshot 2026</li>
          <li>Finalist · Google Prompt War 2026</li>
          <li>Top 30 · Karnataka Police Hackathon</li>
          <li>Finalist · Next Hack 2.0</li>
        </ul>
      </div>
      <div className="ticket">
        <div className="stub flex items-center gap-3 uppercase tracking-[0.085em] text-[#ac2a1e]">
          <img src={mark} alt="" /> FEB 2024 — PRESENT
        </div>
        <h3>React Developer</h3>
        <strong>Analytical Brains Education Pvt. Ltd.</strong>
        <p>
          I maintain five production sites and build reusable React components.
          Lazy loading, caching and asset optimization improved site performance
          by 20%.
        </p>
        <p>
          I also automated more than ten daily tasks with n8n, Zapier and
          language models, saving the team about ten hours a week.
        </p>
        <div className="barcode"></div>
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section id="contact" className="relative text-center">
      <svg className="post sketch" viewBox="0 0 240 170" aria-hidden="true">
        <path
          className="ink"
          d="M8 139C105 207 182 100 124 91C47 79 94 226 195 44"
        />
        <use href="#plane" x="157" y="1" width="74" height="62" />
      </svg>
      <div className="station flex items-center gap-3 uppercase tracking-[0.085em] text-[#ac2a1e]">
        04 &nbsp; Kashmere Gate
      </div>
      <h2>
        Let’s talk<span>.</span>
      </h2>
      <a className="pill" href="mailto:prince.imao4@gmail.com">
        prince.imao4@gmail.com{" "}
        <svg className="icon">
          <use href="#arrow" />
        </svg>
      </a>
      <footer className="flex items-center justify-between px-[var(--pad)]">
        <a href="https://github.com/princeimao">GitHub ↗</a>
        <a href="https://linkedin.com/in/princeimao">LinkedIn ↗</a>
        <a href="#home">Back to top ↑</a>
      </footer>
    </section>
  );
}
