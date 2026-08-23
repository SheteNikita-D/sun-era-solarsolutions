-- 1. QUOTATION REQUESTS ------------------------------------------------------
CREATE TABLE public.quotation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  customer_type text NOT NULL,
  capacity_kw numeric(8,2) NOT NULL,
  address text NOT NULL,
  consumer_number text,
  message text,
  status text NOT NULL DEFAULT 'New',
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.quotation_requests TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quotation_requests TO authenticated;
GRANT ALL ON public.quotation_requests TO service_role;

ALTER TABLE public.quotation_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY qr_public_insert ON public.quotation_requests
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(name) >= 2 AND length(name) <= 100
    AND length(phone) >= 6 AND length(phone) <= 20
    AND (email IS NULL OR length(email) <= 255)
    AND customer_type IN ('Residential', 'Commercial')
    AND capacity_kw > 0 AND capacity_kw <= 10000
    AND length(address) >= 5 AND length(address) <= 500
    AND (consumer_number IS NULL OR length(consumer_number) <= 60)
    AND (message IS NULL OR length(message) <= 2000)
    AND status = 'New'
    AND admin_notes IS NULL
  );

CREATE POLICY qr_admin_select ON public.quotation_requests
  FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE POLICY qr_admin_update ON public.quotation_requests
  FOR UPDATE TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE POLICY qr_admin_delete ON public.quotation_requests
  FOR DELETE TO authenticated USING (public.is_admin(auth.uid()));

CREATE TRIGGER trg_quotation_requests_updated_at
  BEFORE UPDATE ON public.quotation_requests
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX quotation_requests_created_at_idx ON public.quotation_requests (created_at DESC);

-- 2. QUOTATIONS ---------------------------------------------------------------
CREATE TABLE public.quotations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id uuid REFERENCES public.quotation_requests(id) ON DELETE SET NULL,
  quotation_number text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  customer_phone text,
  customer_email text,
  customer_address text,
  capacity_kw numeric(8,2),
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  gst_percent numeric(5,2) NOT NULL DEFAULT 13.8,
  subsidy_amount numeric(12,2) NOT NULL DEFAULT 0,
  subtotal numeric(12,2) NOT NULL DEFAULT 0,
  gst_amount numeric(12,2) NOT NULL DEFAULT 0,
  total_amount numeric(12,2) NOT NULL DEFAULT 0,
  payable_amount numeric(12,2) NOT NULL DEFAULT 0,
  notes text,
  valid_until date,
  status text NOT NULL DEFAULT 'Draft',
  sent_at timestamptz,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.quotations TO authenticated;
GRANT ALL ON public.quotations TO service_role;

ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;

CREATE POLICY quotations_admin_all ON public.quotations
  FOR ALL TO authenticated
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

CREATE TRIGGER trg_quotations_updated_at
  BEFORE UPDATE ON public.quotations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX quotations_request_id_idx ON public.quotations (request_id);

-- 3. PROJECTS (WORK DONE GALLERY) --------------------------------------------
CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location text,
  project_type text,
  description text,
  capacity_kw numeric(8,2),
  image_url text,
  image_path text,
  approved boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.projects TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY projects_public_read ON public.projects
  FOR SELECT TO anon, authenticated USING (approved = true);
CREATE POLICY projects_admin_all ON public.projects
  FOR ALL TO authenticated
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX projects_approved_idx ON public.projects (approved, sort_order);
