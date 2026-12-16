-- E-mail signup with double opt-in, one list per store. Only the server (service role) reads or writes it:
-- row level security is on and there is no policy.
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  email text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'unsubscribed')),
  token uuid NOT NULL DEFAULT gen_random_uuid() UNIQUE,
  -- proof of consent: what was ticked and when
  consent_text text NOT NULL,
  consent_at timestamptz NOT NULL,
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  last_sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, email)
);
CREATE INDEX IF NOT EXISTS newsletter_subscribers_sent_idx ON public.newsletter_subscribers (last_sent_at);
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
