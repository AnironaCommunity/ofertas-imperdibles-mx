-- Ejecutar antes de publicar los archivos. No modifica cupones ni configuraciones existentes.
CREATE TABLE IF NOT EXISTS public.diseno_tarjetas (
  id integer PRIMARY KEY CHECK (id = 1),
  borrador jsonb NOT NULL DEFAULT '{}'::jsonb,
  publicado jsonb DEFAULT NULL,
  revision integer NOT NULL DEFAULT 0,
  actualizado_en timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.diseno_tarjetas ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.diseno_tarjetas FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.diseno_tarjetas TO service_role;
INSERT INTO public.diseno_tarjetas (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
NOTIFY pgrst, 'reload schema';
