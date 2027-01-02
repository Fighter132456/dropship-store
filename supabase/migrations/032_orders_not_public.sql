-- Orders hold buyers' e-mails and addresses. The public key could read any store's orders: the public product
-- functions set the store for the transaction, and PostgREST can embed order_items -> orders behind their result.
-- Only the server (service role) reads these tables, so the public roles get no policy and no privilege. Idempotent.

DROP POLICY IF EXISTS orders_tenant_read ON public.orders;
DROP POLICY IF EXISTS order_items_tenant_read ON public.order_items;
DROP POLICY IF EXISTS cj_sync_log_tenant_read ON public.cj_sync_log;

REVOKE ALL ON public.orders, public.order_items, public.cj_sync_log FROM anon, authenticated;
