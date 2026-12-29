import { createClient } from "@supabase/supabase-js";

const url =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://idklcwiwraywmlgcvboc.supabase.co";
const key =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_fx7oV9IHla4B67-XA5g4dQ_TMDvlxZZ";
export const supabase = createClient(url, key, { auth: { flowType: "pkce" } });

export const themes = {
  identity: "Silver",
  github: "Graphite",
  linkedin: "Cobalt",
  projects: "Sunset",
  work: "Lilac",
  contact: "Mint",
};
export type CustomCard = {
  id: string;
  title: string;
  subtitle: string;
  text: string;
  href: string;
  theme: keyof typeof themes;
  visible: boolean;
};
export type Profile = {
  handle: string;
  display_name: string;
  published: boolean;
  cards: CustomCard[];
};

export function safeLink(href: string) {
  try {
    const url = new URL(href);
    if (url.protocol === "https:" && !url.username && !url.password)
      return url.href;
  } catch {
    return "";
  }
  return "";
}

// Public data is untrusted, even when it was written by a signed-in user.
export function validCard(c: CustomCard) {
  return (
    c &&
    typeof c.id === "string" &&
    /^[a-f0-9-]{36}$/.test(c.id) &&
    typeof c.theme === "string" &&
    Object.hasOwn(themes, c.theme) &&
    typeof c.title === "string" &&
    c.title.trim() &&
    c.title.length <= 20 &&
    typeof c.subtitle === "string" &&
    c.subtitle.length <= 48 &&
    typeof c.text === "string" &&
    c.text.length <= 400 &&
    typeof c.href === "string" &&
    c.href.length <= 500 &&
    (!c.href || !!safeLink(c.href))
  );
}
