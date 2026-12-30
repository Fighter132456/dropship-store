-- One row per signup e-mail handed to the mail service, so the limits count sends, not addresses. No personal data. Idempotent.
CREATE TABLE IF NOT EXISTS public.newsletter_sends (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tenant_id uuid NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  sent_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS newsletter_sends_sent_idx ON public.newsletter_sends (sent_at);
ALTER TABLE public.newsletter_sends ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.newsletter_sends FROM anon, authenticated;

-- Takes one send out of the limits, or says no. The lock makes parallel requests count one after another.
CREATE OR REPLACE FUNCTION public.claim_newsletter_send(tenant_uuid uuid, store_per_hour integer, all_per_day integer)
RETURNS boolean
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('newsletter_sends'));
  IF (SELECT count(*) FROM public.newsletter_sends WHERE tenant_id = tenant_uuid AND sent_at > now() - interval '1 hour') >= store_per_hour
    OR (SELECT count(*) FROM public.newsletter_sends WHERE sent_at > now() - interval '24 hours') >= all_per_day THEN
    RETURN false;
  END IF;
  INSERT INTO public.newsletter_sends (tenant_id) VALUES (tenant_uuid);
  RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.claim_newsletter_send(uuid, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_newsletter_send(uuid, integer, integer) TO service_role;
