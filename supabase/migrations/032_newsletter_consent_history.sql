-- Proof of consent: where it came from, and every earlier state. A repeat signup overwrites the subscriber row,
-- so the database keeps a copy of each version. No code change: the store's signup form is the only writer.
ALTER TABLE public.newsletter_subscribers
  ADD COLUMN IF NOT EXISTS consent_source text NOT NULL DEFAULT 'store_signup_form';

CREATE TABLE IF NOT EXISTS public.newsletter_consent_history (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  subscriber_id uuid NOT NULL REFERENCES public.newsletter_subscribers(id) ON DELETE CASCADE,
  tenant_id uuid NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  status text NOT NULL,
  consent_text text NOT NULL,
  consent_at timestamptz NOT NULL,
  consent_source text NOT NULL,
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  recorded_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS newsletter_consent_history_subscriber_idx ON public.newsletter_consent_history (subscriber_id);
ALTER TABLE public.newsletter_consent_history ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.record_newsletter_consent() RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  INSERT INTO public.newsletter_consent_history
    (subscriber_id, tenant_id, status, consent_text, consent_at, consent_source, confirmed_at, unsubscribed_at)
  VALUES
    (NEW.id, NEW.tenant_id, NEW.status, NEW.consent_text, NEW.consent_at, NEW.consent_source, NEW.confirmed_at, NEW.unsubscribed_at);
  RETURN NULL;
END $$;

-- last_sent_at alone is not a change of consent
DROP TRIGGER IF EXISTS newsletter_consent_history ON public.newsletter_subscribers;
CREATE TRIGGER newsletter_consent_history
  AFTER INSERT OR UPDATE OF status, consent_text, consent_at, consent_source, confirmed_at, unsubscribed_at
  ON public.newsletter_subscribers
  FOR EACH ROW EXECUTE FUNCTION public.record_newsletter_consent();

-- what is known today; versions already overwritten cannot be recovered
INSERT INTO public.newsletter_consent_history
  (subscriber_id, tenant_id, status, consent_text, consent_at, consent_source, confirmed_at, unsubscribed_at)
SELECT s.id, s.tenant_id, s.status, s.consent_text, s.consent_at, s.consent_source, s.confirmed_at, s.unsubscribed_at
FROM public.newsletter_subscribers s
WHERE NOT EXISTS (SELECT 1 FROM public.newsletter_consent_history h WHERE h.subscriber_id = s.id);
