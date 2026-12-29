import { useEffect, useState } from "react";

// Label, starting frequency, ending frequency, seconds, noise mix.
const cues = {
  home: ["Delhi wakes up", 980, 1560, 0.26, 0.04],
  platform: ["Hauz Khas · Platform 2", 200, 90, 1.3, 0.85],
  train: ["Train arriving", 165, 53, 1.45, 0.7],
  doors: ["Doors opening", 814, 814, 0.21, 0.04],
  coach: ["All aboard", 390, 670, 0.32, 0.1],
  handle: ["Handle swing", 350, 220, 0.18, 0.55],
  brake: ["Brakes on", 660, 130, 0.48, 0.55],
  gravity: ["Gravity reversed", 130, 540, 0.35, 0.14],
  tap: ["Tap", 1210, 1210, 0.1, 0.01],
  move: ["Crane motor", 78, 151, 0.22, 0.41],
  lift: ["Hoist engaged", 95, 265, 0.58, 0.48],
  lock: ["Cargo latch", 225, 69, 0.22, 0.76],
  auto: ["Auto horn", 465, 410, 0.17, 0.18],
  ticket: ["Ticket flip", 520, 130, 0.26, 0.92],
  market: ["Chandni Chowk", 210, 170, 1.1, 0.82],
  badge: ["Badge dropped", 1150, 670, 0.14, 0.23],
  sunset: ["Last stop", 500, 360, 0.5, 0.18],
} as const;
type Key = keyof typeof cues;
let ctx: AudioContext | undefined,
  enabled = false;
export function cue(key: Key) {
  const [label, start, end, duration, mix] = cues[key];
  window.dispatchEvent(new CustomEvent("metro-cue", { detail: label }));
  if (!ctx || !enabled || document.hidden) return;
  const audio = ctx;
  const t = audio.currentTime;
  const buffer = audio.createBuffer(
    1,
    Math.ceil(duration * audio.sampleRate),
    audio.sampleRate,
  );
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.frequency.value = key === "train" ? 480 : 1650;
  const pitch = audio.createOscillator();
  pitch.type = "triangle";
  pitch.frequency.setValueAtTime(start, t);
  pitch.frequency.exponentialRampToValueAtTime(end, t + duration);
  function envelope(volume: number) {
    const g = audio.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volume, t + duration * 0.16);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    g.connect(audio.destination);
    return g;
  }
  noise.connect(filter).connect(envelope(mix * 0.32));
  pitch.connect(envelope((1 - mix) * 0.085));
  noise.start();
  pitch.start();
  pitch.stop(t + duration);
  if (
    key === "train" ||
    key === "doors" ||
    key === "lift" ||
    key === "market" ||
    key === "sunset"
  ) {
    // Secondary pulses for wheels on rails, the door warning and the hoist ratchet.
    const count = key === "doors" ? 2 : key === "train" ? 8 : 4;
    for (let i = 0; i < count; i++) {
      const offset =
        t +
        (key === "doors" ? 0.22 : 0.11 * i + 0.07) *
          (key === "doors" ? i + 1 : 1);
      const source = audio.createOscillator();
      const gain = audio.createGain();
      const hz =
        key === "doors"
          ? 814
          : key === "lift"
            ? 90
            : key === "market"
              ? 275
              : key === "sunset"
                ? 560
                : 46;
      source.frequency.setValueAtTime(hz, offset);
      source.frequency.exponentialRampToValueAtTime(
        key === "doors" ? hz : hz * 0.7,
        offset + 0.12,
      );
      gain.gain.setValueAtTime(0, offset);
      gain.gain.linearRampToValueAtTime(0.037, offset + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, offset + 0.13);
      source.connect(gain).connect(audio.destination);
      source.start(offset);
      source.stop(offset + 0.14);
    }
  }
  if (key === "platform" && "speechSynthesis" in window) {
    const msg = new SpeechSynthesisUtterance("Next station, Hauz Khas.");
    msg.lang = "en-IN";
    msg.volume = 0.45;
    speechSynthesis.speak(msg);
  }
}
export function Sound() {
  const [on, setOn] = useState(enabled);
  const [caption, setCaption] = useState("");
  useEffect(() => {
    let timer = 0;
    function notify(e: Event) {
      setCaption((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = window.setTimeout(() => setCaption(""), 1500);
    }
    window.addEventListener("metro-cue", notify);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("metro-cue", notify);
    };
  }, []);
  function toggle() {
    if (!window.AudioContext) {
      setCaption("Audio unavailable");
      return;
    }
    ctx ??= new AudioContext();
    enabled = !enabled;
    setOn(enabled);
    if (enabled) {
      void ctx.resume();
      cue("home");
    } else {
      window.speechSynthesis?.cancel();
      void ctx.close();
      ctx = undefined;
      setCaption("");
    }
  }
  return (
    <div className="sounds">
      <button
        aria-label="Sound effects"
        aria-pressed={on}
        onClick={toggle}
        className={caption ? "sounding" : ""}
      >
        <span aria-hidden="true">
          {[7, 14, 22, 12, 18, 9].map((h, i) => (
            <i key={i} style={{ height: h, animationDelay: -0.13 * i + "s" }} />
          ))}
        </span>
        <small>{on ? "On" : "Off"}</small>
      </button>
      {caption && <output>{caption}</output>}
    </div>
  );
}
