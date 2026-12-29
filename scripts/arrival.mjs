import { Resvg } from "@resvg/resvg-js";
// Build the Metro arrival film and cut it into six eight-frame sheets.
// Requires ffmpeg. The center seam is the door reveal point.
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
const dir = mkdtempSync(tmpdir() + "/metro-");
const gradient = (name, colors, horizontal = false) =>
  '<linearGradient id="' +
  name +
  '" x2="' +
  +horizontal +
  '" y2="' +
  +!horizontal +
  '">' +
  colors
    .split(" ")
    .map(
      (c, i, a) =>
        '<stop offset="' + i / (a.length - 1) + '" stop-color="#' + c + '"/>',
    )
    .join("") +
  "</linearGradient>";
const repeat = (n, draw) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
function glass(x, y, w, h, seed) {
  return `<g transform="translate(${x} ${y})">
 <rect x="-10" y="-10" width="${w + 20}" height="${h + 20}" rx="32" fill="#2c2927" stroke="#f4e7cc" stroke-width="3"/>
 <rect width="${w}" height="${h}" rx="24" fill="url(#glass)" stroke="#191713" stroke-width="5"/>
 <clipPath id="c${seed}"><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="22"/></clipPath>
 <g clip-path="url(#c${seed})">
 <path stroke="#e8cb90" stroke-width="5" d="M0 28h${w} M0 44h${w}"/>
 ${repeat(
   Math.ceil(w / 107),
   (
     i,
   ) => `<g transform="translate(${48 + i * 110} ${130 + Math.sin(seed + i * 5) * 22})" fill="#29282a">
 <path d="M-59 210Q-68 43 -28 44L-10 36V19 Q-45 -22 -19 -37 Q19 -58 26 -24 L31 -10 27 -7 26 9Q26 17 12 17L11 36Q70 42 58 210Z"/>
 ${(i + seed) % 2 ? '<circle cx="-25" cy="-14" r="18"/>' : ""}</g>`,
 )}
 <path fill="#fff" opacity=".12" d="M-15 0h${w * 0.42}l-143 260h-180ZM${w * 0.51} 0h20l-140 260h-20Z"/>
 </g></g>`;
}
const carriage = repeat(
  5,
  (i) => `<g transform="translate(${(i - 1) * 1140 + 640} 0)">
<path stroke="#4a4338" stroke-width="6" fill="#28231e" d="M-303 758V48Q-303 16 -272 16H272Q303 16 303 48V758Z"/>
${[-1, 1]
  .map(
    (sign, k) => `<g transform="translate(${k ? 6 : -294} 0)">
 <rect y="25" width="288" height="708" rx="16" stroke="#080706" stroke-width="3" fill="url(#door)"/>
 <path d="M0 395h288v78H0Z" fill="url(#red)"/>
 <path d="M0 397h288 M0 711h288 M0 58h288" stroke="#594937" stroke-width="2"/>
 ${glass(36, 94, 216, 249, i * 3 + k)}
 <rect x="${k ? 8 : 266}" y="332" width="12" height="132" rx="6" fill="#251e18"/>
 <path d="M9 56v633 M279 55v640" stroke="#fffce5" stroke-width="2"/>
 <path d="M22 673h244M22 678h244M22 683h244" stroke="#443d34" stroke-width="2"/>
 </g>`,
  )
  .join("")}
${glass(365, 84, 410, 265, i * 3 + 2)}
<g fill="none" stroke="#ad2916" stroke-width="8"><circle cx="570" cy="564" r="46"/><path d="M526 550h88M526 578h88M558 578l24-28"/></g>
<path fill="#453e33" d="M-314 699h628v10h-628Z"/><rect x="-275" y="714" width="550" height="6" fill="#ccb584"/>
</g>`,
);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4700" height="720"><defs>
${gradient("shell", "777067 d2cbc0 f5efdd c2bbaf e6dbcb b6aca1 9a9185 443f39")}
${gradient("door", "ada89e e6dfd2 faf6ec c8c6bd d3cfc6 a69e94", true)}
${gradient("glass", "2c2e2f 5a544c 635f54 3c3c3b")}
${gradient("red", "b62319 db3622 c12517")}
</defs>
<rect width="4700" height="720" fill="url(#shell)"/>
<rect y="395" width="4700" height="78" fill="url(#red)"/>
${repeat(10, (i) => `<path stroke="#655e52" stroke-width="2" d="M0 ${620 + i * 8}h4700"/>`)}
${carriage}</svg>`;
writeFileSync(dir + "/car.svg", svg);
writeFileSync(dir + "/car.png", new Resvg(svg).render().asPng());
const video = dir + "/arrival.mp4";
execFileSync("ffmpeg", [
  "-loglevel",
  "error",
  "-loop",
  "1",
  "-framerate",
  "24",
  "-i",
  dir + "/car.png",
  "-vf",
  "crop=1280:720:'2280*pow(1-n/47,2.1)':0,format=yuv420p",
  "-frames:v",
  "48",
  "-crf",
  "15",
  video,
]);
execFileSync("ffmpeg", [
  "-loglevel",
  "error",
  "-y",
  "-i",
  video,
  "-vf",
  "tile=2x4",
  "-quality",
  "79",
  "-f",
  "image2",
  "-c:v",
  "libwebp",
  "src/frames/strip%d.webp",
]);
console.log(video);
