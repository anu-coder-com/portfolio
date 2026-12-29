-- Save a wallet and its ordered cards atomically. Never grant public table reads.
begin;
create table public.identity_wallets (
  owner uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  handle text unique not null check (handle ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null check (length(trim(display_name)) between 1 and 48),
  published boolean not null default false,
  cards jsonb not null default '[]' check (
    jsonb_typeof(cards) = 'array' and jsonb_array_length(cards) <= 12
    and octet_length(cards::text) <= 32768
  )
);
alter table public.identity_wallets enable row level security;
revoke all on public.identity_wallets from public, anon, authenticated;
grant select, insert, update, delete on public.identity_wallets to authenticated;
create policy wallet_owner on public.identity_wallets for all to authenticated
  using (owner = (select auth.uid())) with check (owner = (select auth.uid()));

-- Expose only allowlisted fields, excluding account IDs, drafts and hidden cards.
create schema wallet_private;
grant usage on schema wallet_private to anon, authenticated;
create function wallet_private.read_identity_wallet(username text)
returns jsonb language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object('handle', w.handle, 'display_name', w.display_name,
    'cards', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', c->>'id', 'title', c->>'title', 'subtitle', c->>'subtitle',
        'text', c->>'text', 'href', c->>'href', 'theme', c->>'theme'
      ) order by position)
      from jsonb_array_elements(w.cards) with ordinality as item(c,position)
      where c->'visible' = 'true'::jsonb
    ), '[]'::jsonb))
  from public.identity_wallets w where w.handle = username and w.published
$$;
revoke all on function wallet_private.read_identity_wallet(text) from public;
grant execute on function wallet_private.read_identity_wallet(text) to anon, authenticated;
create function public.read_identity_wallet(username text)
returns jsonb language sql stable security invoker set search_path = ''
as $$ select wallet_private.read_identity_wallet(username) $$;
revoke all on function public.read_identity_wallet(text) from public;
grant execute on function public.read_identity_wallet(text) to anon, authenticated;
commit;
