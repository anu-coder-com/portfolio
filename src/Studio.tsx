import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import {
  supabase,
  themes,
  validCard,
  type Profile,
  type CustomCard,
} from "./walletData";
import { CustomPreview } from "./Wallet";

function Account({ id }: { id: string }) {
  const [profile, setProfile] = useState<Profile>();
  const [busy, setBusy] = useState(false);
  const [status, message] = useState("Loading your wallet…");
  const [saved, setSaved] = useState("");
  useEffect(() => {
    let active = true;
    supabase
      .from("identity_wallets")
      .select("handle,display_name,published,cards")
      .eq("owner", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          message(
            "Couldn’t load the wallet. Check the connection and database setup.",
          );
          return;
        }
        const row = data as Profile | null;
        setProfile(
          row ?? { handle: "", display_name: "", published: false, cards: [] },
        );
        if (row?.published) setSaved(row.handle);
        message("");
      });
    return () => {
      active = false;
    };
  }, [id]);
  if (!profile) return <p role="status">{status}</p>;
  const { cards } = profile;
  function change(fields: Partial<Profile>) {
    setProfile({ ...profile!, ...fields });
    message("");
    setSaved("");
  }
  function update(index: number, fields: Partial<CustomCard>) {
    change({
      cards: cards.map((c, i) => (i === index ? { ...c, ...fields } : c)),
    });
  }
  function move(i: number, to: number) {
    const ordered = [...cards];
    ordered.splice(to, 0, ...ordered.splice(i, 1));
    change({ cards: ordered });
  }
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (!profile.display_name.trim() || !cards.every(validCard)) {
          message(
            "Enter a name and card titles. Use full HTTPS links or leave them blank.",
          );
          return;
        }
        if (profile.published && !cards.some((c) => c.visible)) {
          message("Choose at least one public card or save as private.");
          return;
        }
        setBusy(true);
        const { error } = await supabase
          .from("identity_wallets")
          .upsert({ ...profile, owner: id }, { onConflict: "owner" });
        setBusy(false);
        if (error) {
          message(
            error.code === "23505"
              ? "That username is taken. Choose another."
              : "Couldn’t save. Check your connection and try again.",
          );
          return;
        }
        setSaved(profile.published ? profile.handle : "");
        message(
          profile.published ? "Wallet published." : "Private wallet saved.",
        );
      }}
    >
      <fieldset disabled={busy}>
        <label>
          Display name
          <input
            required
            maxLength={48}
            value={profile.display_name}
            onChange={(e) => change({ display_name: e.target.value })}
          />
        </label>
        <label>
          Username
          <input
            required
            pattern="[a-z0-9_]{3,24}"
            title="3–24 lowercase letters, numbers or underscores"
            maxLength={24}
            value={profile.handle}
            onChange={(e) => change({ handle: e.target.value.toLowerCase() })}
          />
        </label>
        <p>Changing your username changes your public link and QR codes.</p>
        {cards.map((c, i) => (
          <details key={c.id}>
            <summary>
              {c.title || "New card"} · {c.visible ? "Public" : "Private"}
            </summary>
            <CustomPreview card={c} name={profile.display_name} />
            <label>
              Card title
              <input
                maxLength={20}
                value={c.title}
                onChange={(e) => update(i, { title: e.target.value })}
              />
            </label>
            <label>
              Headline
              <input
                maxLength={48}
                value={c.subtitle}
                onChange={(e) => update(i, { subtitle: e.target.value })}
              />
            </label>
            <label>
              Description
              <textarea
                maxLength={400}
                value={c.text}
                onChange={(e) => update(i, { text: e.target.value })}
              />
            </label>
            <label>
              Link
              <input
                placeholder="https://"
                maxLength={500}
                value={c.href}
                onChange={(e) => update(i, { href: e.target.value.trim() })}
              />
            </label>
            <label>
              Finish
              <select
                value={c.theme}
                onChange={(e) =>
                  update(i, { theme: e.target.value as CustomCard["theme"] })
                }
              >
                {Object.entries(themes).map(([k, v]) => (
                  <option value={k} key={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <input
                type="checkbox"
                checked={c.visible}
                onChange={(e) => update(i, { visible: e.target.checked })}
              />{" "}
              Public card
            </label>
            <div className="w-actions">
              <button
                type="button"
                className="w-action"
                aria-label="Move up"
                disabled={!i}
                onClick={() => move(i, i - 1)}
              >
                <ArrowUp />
              </button>
              <button
                type="button"
                className="w-action"
                aria-label="Move down"
                disabled={i === cards.length - 1}
                onClick={() => move(i, i + 1)}
              >
                <ArrowDown />
              </button>
              <button
                type="button"
                className="w-action"
                onClick={() => {
                  if (confirm("Remove this card when you save?"))
                    change({ cards: cards.filter((item) => item !== c) });
                }}
              >
                <Trash2 />
                Remove
              </button>
            </div>
          </details>
        ))}
        {cards.length < 12 && (
          <button
            type="button"
            className="w-text"
            onClick={() =>
              change({
                cards: [
                  ...cards,
                  {
                    id: crypto.randomUUID(),
                    title: "Identity",
                    subtitle: "",
                    text: "",
                    href: "",
                    theme: "identity",
                    visible: false,
                  },
                ],
              })
            }
          >
            <Plus />
            Add card
          </button>
        )}
        <label>
          <input
            type="checkbox"
            checked={profile.published}
            onChange={(e) => change({ published: e.target.checked })}
          />{" "}
          Publish wallet
        </label>
        <p>
          Publishing shares your name, username and public cards with anyone.
          Private cards stay hidden.
        </p>
        <button className="w-action primary">
          {busy ? "Saving…" : "Save wallet"}
        </button>
      </fieldset>
      <p role="status">{status}</p>
      {saved && (
        <a className="w-action" href={"/wallet?user=" + saved}>
          View & share @{saved}
        </a>
      )}
    </form>
  );
}

export default function Studio() {
  const [user, setUser] = useState<string | null>();
  const [status, message] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const result = supabase.auth.onAuthStateChange((_, session) =>
      setUser(session?.user.id ?? null),
    );
    return () => result?.data.subscription.unsubscribe();
  }, []);
  return (
    <main className="w-main">
      <div className="w-studio">
        <a href="/wallet">← Digital Wallet</a>
        <h2>Wallet Studio</h2>
        {user === undefined ? (
          <p>Checking session…</p>
        ) : user ? (
          <>
            <button
              className="w-text"
              onClick={async () => {
                const { error } = await supabase.auth.signOut({
                  scope: "local",
                });
                message(error ? "Sign out failed. Try again." : "");
              }}
            >
              Sign out
            </button>
            <Account key={user} id={user} />
          </>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const email = String(
                new FormData(e.currentTarget).get("email"),
              ).trim();
              setBusy(true);
              const { error } = await supabase.auth.signInWithOtp({
                email,
                options: {
                  emailRedirectTo: location.origin + "/wallet?studio=1",
                },
              });
              setBusy(false);
              message(
                error
                  ? error.message
                  : "Check your email and open the sign-in link in this browser.",
              );
            }}
          >
            <p>
              Sign in or create an account with an email link to build your own
              wallet.
            </p>
            <label>
              Email
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <button disabled={busy} className="w-action primary">
              {busy ? "Sending…" : "Email me a sign-in link"}
            </button>
          </form>
        )}
        <p role="status">{status}</p>
      </div>
    </main>
  );
}
