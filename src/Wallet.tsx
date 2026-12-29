import { useCardSwipe, type Direction } from "./useCardSwipe";
import {
  supabase,
  validCard,
  safeLink,
  type Profile,
  type CustomCard,
} from "./walletData";
import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronRight,
  ChevronLeft,
  CodeXml,
  ContactRound,
  Copy,
  Download,
  MapPin,
  QrCode,
  Radio,
  Share2,
  UserRoundPlus,
  X,
} from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { projects } from "./Projects";
import { homePath, walletPath } from "./routes";
import "./wallet.css";

const email = "prince.imao4@gmail.com";
const github = "https://github.com/princeimao";
const linkedin = "https://linkedin.com/in/princeimao";
const online = location.protocol !== "file:";
const cards = [
  {
    id: "github",
    name: "@princeimao",
    subtitle: "TypeScript · React · Node.js",
    title: "GitHub",
    icon: (
      <svg className="icon">
        <use href="#github" />
      </svg>
    ),
    detail: "@princeimao",
    text: "Source code",
    action: "View GitHub",
    href: github,
  },
  {
    id: "linkedin",
    name: "Prince Gupta",
    subtitle: "Full Stack Developer",
    title: "LinkedIn",
    icon: (
      <svg className="icon">
        <use href="#linkedin" />
      </svg>
    ),
    detail: "in/princeimao",
    text: "Connect with me on LinkedIn to follow my work.",
    action: "Connect on LinkedIn",
    href: linkedin,
  },
  {
    id: "projects",
    name: "My projects",
    subtitle: "Selected projects",
    title: "Portfolio",
    icon: <CodeXml />,
    detail: "Selected work",
    text: "Featured projects",
    action: "Explore projects",
    href: homePath + "#projects",
  },
  {
    id: "work",
    name: "React Developer",
    subtitle: "Analytical Brains Education",
    title: "Experience",
    icon: <BriefcaseBusiness />,
    detail: "Since 2024",
    text: "React Developer at Analytical Brains Education Pvt. Ltd. I maintain five production sites and automate repetitive work with n8n and Zapier.",
    action: "View experience",
    href: homePath + "#experience",
  },
  {
    id: "contact",
    name: "Prince Gupta",
    subtitle: "prince.imao4@gmail.com",
    title: "Contact",
    icon: <ContactRound />,
    detail: "Email & vCard",
    text: "Get in touch by email or save my details to your contacts.",
    action: "Send email",
    href: "mailto:" + email,
  },
  {
    id: "identity",
    name: "Prince Gupta",
    subtitle: "Full Stack Developer",
    title: "Identity",
    icon: <b className="w-mark">PG.</b>,
    detail: "",
    text: "I’m Prince, a full stack developer based in New Delhi. I build React apps and automate everyday workflows.",
    action: "About me",
    href: homePath + "#about",
  },
];
type Card = (typeof cards)[number] & { theme?: string };
const vCard = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Gupta;Prince;;;",
  "FN:Prince Gupta",
  "TITLE:Full Stack Developer",
  "EMAIL;TYPE=INTERNET:" + email,
  ...(online ? ["URL:" + location.origin + "/"] : []),
  "URL:" + github,
  "URL:" + linkedin,
  "END:VCARD",
  "",
].join("\r\n");

function SaveContact() {
  return (
    <a
      className="w-action primary"
      download="Prince-Gupta.vcf"
      href={"data:text/vcard;charset=utf-8," + encodeURIComponent(vCard)}
    >
      <UserRoundPlus />
      Save contact
    </a>
  );
}

function Pass({ card }: { card: Card }) {
  const identity = card.id === "identity";
  return (
    <div
      className={
        "w-pass w-" + (card.theme ?? card.id) + (card.theme ? " w-custom" : "")
      }
    >
      <svg
        className="w-lines"
        aria-hidden="true"
        viewBox="0 0 440 270"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 38 }, (_, i) => (
          <ellipse
            key={i}
            cx="330"
            cy="120"
            rx={68 + i * 2.8}
            ry={115 + i}
            transform={`rotate(${i * 3.8} 330 120)`}
          />
        ))}
      </svg>
      <div className="w-row">
        {card.icon}
        {identity ? (
          <>
            <small>IDENTITY</small>
            <Radio className="w-signal" />
          </>
        ) : (
          <>
            {card.title}
            <small>{card.detail}</small>
            <ChevronRight size={17} />
          </>
        )}
      </div>
      <div className="w-owner">
        <strong>{card.name}</strong>
        {card.subtitle}
      </div>
      {identity && (
        <div className="w-serial">
          <MapPin size={15} /> New Delhi, IN <i />
        </div>
      )}
    </div>
  );
}

type Reader = {
  write(
    message: { records: { recordType: string; data: string }[] },
    options: { signal: AbortSignal },
  ): Promise<void>;
};
const NFC = (window as Window & { NDEFReader?: new () => Reader }).NDEFReader;

function Sharing({ card, nfc }: { card?: Card; nfc: boolean }) {
  const qr = useRef<HTMLCanvasElement>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  const url = online
    ? location.origin + (card ? cardPath(card) : basePath)
    : "";
  const title = "Digital Wallet · " + (card?.title ?? "Digital Wallet");
  async function write() {
    if (!NFC) return;
    const request = new AbortController();
    controller.current = request;
    setBusy(true);
    setNotice("Hold a writable NFC tag against your phone.");
    try {
      await new NFC().write(
        { records: [{ recordType: "url", data: url }] },
        { signal: request.signal },
      );
      setNotice("Wallet link written to the tag.");
    } catch {
      setNotice(
        request.signal.aborted
          ? "Write cancelled."
          : "Couldn’t write. Check NFC, browser permission and tag capacity.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {nfc ? (
        <>
          <Radio size={64} className={busy ? "w-pulse" : ""} />
          <p>
            {NFC
              ? "Write this wallet URL to a compatible NFC tag. This replaces the tag’s existing message."
              : "This browser can’t write NFC tags. Copy the link and write it as a URL record using an NFC writing app, or open this page in Chrome on Android over HTTPS."}
          </p>
          {NFC && (
            <button
              className="w-action primary"
              onClick={() => (busy ? controller.current?.abort() : write())}
            >
              {busy ? "Cancel" : "Write NFC tag"}
            </button>
          )}
        </>
      ) : (
        <>
          <QRCodeCanvas
            ref={qr}
            value={url}
            size={512}
            marginSize={4}
            title={title}
          />
          <button
            className="w-text"
            onClick={() => {
              const link = document.createElement("a");
              link.href = qr.current!.toDataURL();
              link.download = (card?.id ?? "wallet") + ".png";
              link.click();
            }}
          >
            <Download size={18} /> Download QR
          </button>
        </>
      )}
      <input
        readOnly
        aria-label="Share link"
        value={url}
        onFocus={(e) => e.target.select()}
      />
      <div className="w-actions">
        <button
          className="w-action"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              setNotice("Link copied.");
            } catch {
              setNotice("Select the link above and copy it manually.");
            }
          }}
        >
          <Copy />
          Copy link
        </button>
        {navigator.share && (
          <button
            className="w-action primary"
            onClick={async () => {
              try {
                await navigator.share({ title, url });
              } catch (error) {
                if (!(
                  error instanceof DOMException && error.name === "AbortError"
                ))
                  setNotice("Sharing unavailable. Copy the link instead.");
              }
            }}
          >
            <Share2 />
            Share
          </button>
        )}
      </div>
      <div role="status">{notice}</div>
    </>
  );
}

function CardModel({
  card,
  preview = false,
}: {
  card: Card;
  preview?: boolean;
}) {
  const [back, flip] = useState(false);
  return (
    <button
      type="button"
      className="w-model"
      aria-pressed={back}
      aria-label="Flip card"
      onPointerMove={(e) => tilt(e, 18)}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      onClick={() => flip(!back)}
    >
      <div className="w-solid">
        <Pass card={card} />
        {[-2, -1, 0, 1, 2].map((z) => (
          <i key={z} style={{ transform: "translateZ(" + z + "px)" }} />
        ))}
        <div className="w-back">
          {online && !preview ? (
            <QRCodeCanvas
              size={384}
              marginSize={4}
              value={location.origin + cardPath(card)}
            />
          ) : (
            <Radio size={40} />
          )}
          <strong>{card.title}</strong>
        </div>
      </div>
      <div className="w-hint">↻ {back ? "Show front" : "Flip card"}</div>
    </button>
  );
}

function tilt(e: React.PointerEvent<HTMLButtonElement>, range: number) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width,
    y = (e.clientY - box.top) / box.height;
  el.style.setProperty("--ry", (x - 0.5) * range * 2 + "deg");
  el.style.setProperty("--rx", (0.5 - y) * range * 1.5 + "deg");
  el.style.setProperty("--light", x * 100 + "%");
}
function resetTilt(e: React.PointerEvent<HTMLButtonElement>) {
  for (const key of ["--rx", "--ry", "--light"])
    e.currentTarget.style.removeProperty(key);
}

function customCard(c: CustomCard, name: string): Card {
  return {
    ...c,
    name,
    icon: <ContactRound />,
    detail: "",
    href: safeLink(c.href),
    action: "Open link",
  };
}
export function CustomPreview({
  card,
  name,
}: {
  card: CustomCard;
  name: string;
}) {
  return <CardModel preview card={customCard(card, name || "Your name")} />;
}
const params = new URLSearchParams(location.search);
const handle = params.get("user");
const basePath =
  walletPath + (handle ? "?user=" + encodeURIComponent(handle) : "");
const cardPath = (card: Card) =>
  basePath + (handle ? "&" : "?") + "card=" + card.id;
const Studio = lazy(() => import("./Studio"));

function MemberWallet({ username }: { username: string }) {
  const [profile, setProfile] = useState<Profile>();
  const [status, message] = useState("Loading wallet…");
  useEffect(() => {
    if (!/^[a-z0-9_]{3,24}$/.test(username) || !supabase) {
      message("Wallet unavailable.");
      return;
    }
    supabase
      .rpc("read_identity_wallet", { username })
      .then(({ data, error }) => {
        if (error) {
          message(
            "Couldn’t load this wallet. Check your connection and try again.",
          );
          return;
        }
        if (!data) {
          message("This wallet is private or unavailable.");
          return;
        }
        const profile = data as Profile;
        setProfile({ ...profile, cards: profile.cards.filter(validCard) });
        document.title = profile.display_name + " · Digital Wallet";
      });
  }, [username]);
  if (!profile)
    return (
      <main className="w-main">
        <p role="status">{status}</p>
      </main>
    );
  return (
    <Deck
      name={profile.display_name}
      cards={profile.cards.map((c) => customCard(c, profile.display_name))}
    />
  );
}
export default function Wallet() {
  if (online && params.has("studio"))
    return (
      <Suspense fallback={<main className="w-main">Loading studio…</main>}>
        <Studio />
      </Suspense>
    );
  if (online && handle !== null) return <MemberWallet username={handle} />;
  return <Deck name="Prince Gupta" cards={cards} />;
}

function currentCard(cards: Card[]) {
  return online
    ? cards.find(
        (c) => c.id === new URLSearchParams(location.search).get("card"),
      )
    : undefined;
}
function Deck({ name, cards }: { name: string; cards: Card[] }) {
  const [card, select] = useState(() => currentCard(cards));
  const [panel, setPanel] = useState<"share" | "nfc" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const open = Boolean(card || panel);
  const [front, setFront] = useState(() =>
    card ? cards.indexOf(card) : cards.length - 1,
  );
  const ordered = [...cards.slice(front + 1), ...cards.slice(0, front + 1)];
  const direction = useRef<Direction>(1);
  const active = card ? cards.indexOf(card) : front;
  const neighbor = (by: number) => (active + by + cards.length) % cards.length;
  function step(by: Direction) {
    if (cards.length < 2 || panel) return;
    direction.current = by;
    const index = neighbor(by);
    setFront(index);
    if (card) {
      const next = cards[index];
      if (online) history.replaceState(history.state, "", cardPath(next));
      select(next);
      dialog.current?.scrollTo(0, 0);
    }
  }
  const stackSwipe = useCardSwipe(cards.length > 1, step);
  const focusedSwipe = useCardSwipe(cards.length > 1, step);
  const track = useRef<HTMLDivElement>(null);
  const previousFront = useRef(front);
  useLayoutEffect(() => {
    const el = track.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = el.animate(
      [
        {
          transform:
            "translateX(" + direction.current * (el.offsetWidth + 3) + "px)",
        },
        { transform: "translateX(0)", opacity: 1 },
      ],
      { duration: 260, easing: "ease-out" },
    );
    return () => animation.cancel();
  }, [card]);
  useLayoutEffect(() => {
    const changed = previousFront.current !== front;
    previousFront.current = front;
    if (
      !changed ||
      open ||
      !stack.current ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const buttons = Array.from(stack.current.querySelectorAll("button"));
    if (buttons.length < 2) return;
    const offset = buttons[0].offsetHeight;
    const animations = buttons.map((button, i) => {
      const moving =
        direction.current === 1 ? i === buttons.length - 1 : i === 0;
      return button.animate(
        [
          moving
            ? {
                transform:
                  "translateX(" + direction.current * 48 + "%) rotate(5deg)",
                opacity: 0,
              }
            : { transform: "translateY(" + direction.current * offset + "px)" },
          { transform: "none", opacity: 1 },
        ],
        { duration: 310, easing: "cubic-bezier(.2,.8,.3,1)" },
      );
    });
    return () => animations.forEach((a) => a.cancel());
  }, [front, open]);
  function pager() {
    if (cards.length < 2) return null;
    return (
      <div className="w-pager">
        <button aria-label="Previous card" onClick={() => step(-1)}>
          <ChevronLeft size={20} />
        </button>
        <div aria-live="polite">
          {card ? "Swipe to browse" : "Swipe cards"} · {active + 1} /{" "}
          {cards.length}
        </div>
        <button aria-label="Next card" onClick={() => step(1)}>
          <ChevronRight size={20} />
        </button>
      </div>
    );
  }

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(stack.current!.children, {
        y: 65,
        x: 30,
        opacity: 0,
        stagger: 0.065,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    });
    return () => motion.revert();
  }, []);
  useEffect(() => {
    function sync() {
      const next = currentCard(cards);
      if (next) setFront(cards.indexOf(next));
      select(next);
      setPanel(null);
    }
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useLayoutEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  function close() {
    if (card && online) {
      if (history.state?.walletEntry) history.back();
      else history.replaceState(null, "", basePath);
    }
    select(undefined);
    setPanel(null);
  }
  return (
    <main
      className="w-main w-deck"
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey || panel) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="w-intro">
        <div className="w-kicker">
          <i /> {handle ? "@" + handle : name}
        </div>
        <h1 className={handle ? "w-member" : ""}>
          {handle ? name : "Digital Wallet"}
          <span>.</span>
        </h1>
        <div className="w-actions">
          {!handle && <SaveContact />}
          {online && (
            <button className="w-action" onClick={() => setPanel("share")}>
              <QrCode />
              Share wallet
            </button>
          )}
        </div>
        {online && (
          <button className="w-text" onClick={() => setPanel("nfc")}>
            <Radio size={19} /> Set up NFC tag <ChevronRight size={16} />
          </button>
        )}
        {online && (
          <a className="w-text w-studio-link" href="/wallet?studio=1">
            <UserRoundPlus size={19} /> Create or edit your wallet{" "}
            <ChevronRight size={16} />
          </a>
        )}
      </div>
      <div className="w-browser">
        <div className="w-stack" ref={stack} {...stackSwipe}>
          {!cards.length && <p>No public cards yet.</p>}
          {ordered.map((c) => (
            <button
              key={c.id}
              onPointerMove={(e) => tilt(e, 5)}
              onPointerLeave={resetTilt}
              onPointerCancel={resetTilt}
              aria-label={"Open " + c.title}
              onClick={() => {
                if (online)
                  history.pushState({ walletEntry: true }, "", cardPath(c));
                setFront(cards.indexOf(c));
                select(c);
              }}
            >
              <Pass card={c} />
            </button>
          ))}
        </div>
        {pager()}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="w-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="w-inner">
          <div className="w-row">
            <h2 id="w-title">
              {panel === "nfc"
                ? "NFC tag"
                : panel
                  ? "Share " + (card?.title ?? "wallet")
                  : card?.title}
            </h2>
            <button aria-label="Close" onClick={close}>
              <X />
            </button>
          </div>
          {panel ? (
            <Sharing card={card} nfc={panel === "nfc"} />
          ) : (
            card && (
              <>
                <div className="w-carousel" {...focusedSwipe}>
                  <div className="w-track" ref={track}>
                    {cards.length > 1 && (
                      <button
                        aria-label="Show previous card"
                        className="w-peek w-before"
                        onClick={() => step(-1)}
                      >
                        <Pass card={cards[neighbor(-1)]} />
                      </button>
                    )}
                    <CardModel key={card.id} card={card} />
                    {cards.length > 1 && (
                      <button
                        aria-label="Show next card"
                        className="w-peek w-after"
                        onClick={() => step(1)}
                      >
                        <Pass card={cards[neighbor(1)]} />
                      </button>
                    )}
                  </div>
                </div>
                {pager()}
                <p>{card.text}</p>
                {(card.id === "projects" || card.id === "github") &&
                  projects.map((p) => (
                    <a
                      className="w-project"
                      key={p.name}
                      href={
                        card.id === "github" ? p.source : (p.demo ?? p.source)
                      }
                    >
                      {p.name} · {p.title}
                      <ArrowUpRight />
                    </a>
                  ))}
                <div className="w-actions">
                  {card.href && (
                    <a
                      className="w-action primary"
                      href={card.href}
                      rel="noreferrer"
                    >
                      {card.action}
                      <ArrowUpRight />
                    </a>
                  )}
                  {online && (
                    <button
                      className="w-action"
                      onClick={() => setPanel("share")}
                    >
                      <QrCode />
                      Share card
                    </button>
                  )}
                  {(card.id === "contact" || card.id === "identity") && (
                    <SaveContact />
                  )}
                </div>
              </>
            )
          )}
        </div>
      </dialog>
    </main>
  );
}
