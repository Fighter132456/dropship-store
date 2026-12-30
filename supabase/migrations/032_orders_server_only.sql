-- Orders hold buyers' e-mails and addresses. The public key could read them: the read policies only asked for a tenant id,
-- which any caller sets through the public product functions (the order tables can be embedded in their answer).
-- Only the server (service role) reads these tables. Idempotent.
DROP POLICY IF EXISTS orders_tenant_read ON public.orders;
DROP POLICY IF EXISTS order_items_tenant_read ON public.order_items;
DROP POLICY IF EXISTS cj_sync_log_tenant_read ON public.cj_sync_log;
REVOKE ALL ON public.orders, public.order_items, public.cj_sync_log FROM anon, authenticated;
