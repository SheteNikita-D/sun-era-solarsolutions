-- helpers
CREATE OR REPLACE FUNCTION public.update_updated_at_column() RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql SET search_path = public;

CREATE TABLE public.admins (
  id uuid PRIMARY KEY,
  email text NOT NULL,
  role text NOT NULL DEFAULT 'admin',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.admins TO authenticated;
GRANT ALL ON public.admins TO service_role;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_admin(_uid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.admins WHERE id = _uid)
$$;

CREATE POLICY "admins_read_self" ON public.admins FOR SELECT TO authenticated USING (id = auth.uid());

-- leads
CREATE TYPE public.lead_status AS ENUM ('New','Contacted','Interested','Converted','Not Interested','Closed');
CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  location text,
  property_type text,
  service text,
  requirement text,
  message text,
  source text NOT NULL DEFAULT 'website',
  status public.lead_status NOT NULL DEFAULT 'New',
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.leads TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.leads TO authenticated;
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "leads_public_insert" ON public.leads FOR INSERT TO anon, authenticated WITH CHECK (
  length(name) BETWEEN 2 AND 100 AND length(phone) BETWEEN 6 AND 20
  AND (email IS NULL OR length(email) <= 255)
  AND (message IS NULL OR length(message) <= 2000)
  AND (requirement IS NULL OR length(requirement) <= 500)
  AND status = 'New' AND admin_notes IS NULL
);
CREATE POLICY "leads_admin_select" ON public.leads FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE POLICY "leads_admin_update" ON public.leads FOR UPDATE TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE POLICY "leads_admin_delete" ON public.leads FOR DELETE TO authenticated USING (public.is_admin(auth.uid()));
CREATE INDEX leads_created_idx ON public.leads (created_at DESC);
CREATE INDEX leads_status_idx ON public.leads (status);
CREATE TRIGGER leads_updated BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- faq
CREATE TABLE public.faq (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  category text,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.faq TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.faq TO authenticated;
GRANT ALL ON public.faq TO service_role;
ALTER TABLE public.faq ENABLE ROW LEVEL SECURITY;
CREATE POLICY "faq_public_read" ON public.faq FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "faq_admin_all" ON public.faq FOR ALL TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE INDEX faq_sort_idx ON public.faq (sort_order);
CREATE TRIGGER faq_updated BEFORE UPDATE ON public.faq FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- knowledge base
CREATE TABLE public.knowledge_base (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text,
  title text NOT NULL,
  content text NOT NULL,
  approved boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.knowledge_base TO authenticated;
GRANT ALL ON public.knowledge_base TO service_role;
ALTER TABLE public.knowledge_base ENABLE ROW LEVEL SECURITY;
CREATE POLICY "kb_admin_all" ON public.knowledge_base FOR ALL TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER kb_updated BEFORE UPDATE ON public.knowledge_base FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- site settings
CREATE TABLE public.site_settings (
  key text PRIMARY KEY,
  value text NOT NULL,
  label text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "settings_public_read" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "settings_admin_write" ON public.site_settings FOR ALL TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));

-- analytics
CREATE TABLE public.page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page text NOT NULL,
  anonymous_session_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.page_views TO anon;
GRANT SELECT, INSERT ON public.page_views TO authenticated;
GRANT ALL ON public.page_views TO service_role;
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pv_public_insert" ON public.page_views FOR INSERT TO anon, authenticated WITH CHECK (length(page) <= 200 AND length(anonymous_session_id) <= 64);
CREATE POLICY "pv_admin_select" ON public.page_views FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE INDEX pv_created_idx ON public.page_views (created_at DESC);
CREATE INDEX pv_page_idx ON public.page_views (page);

CREATE TABLE public.analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  page text,
  anonymous_session_id text NOT NULL,
  device_category text,
  source text,
  approximate_region text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.analytics_events TO anon;
GRANT SELECT, INSERT ON public.analytics_events TO authenticated;
GRANT ALL ON public.analytics_events TO service_role;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ae_public_insert" ON public.analytics_events FOR INSERT TO anon, authenticated WITH CHECK (length(event_type) <= 60 AND length(anonymous_session_id) <= 64);
CREATE POLICY "ae_admin_select" ON public.analytics_events FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE INDEX ae_created_idx ON public.analytics_events (created_at DESC);
CREATE INDEX ae_type_idx ON public.analytics_events (event_type);

CREATE TABLE public.contact_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  anonymous_session_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_events TO anon;
GRANT SELECT, INSERT ON public.contact_events TO authenticated;
GRANT ALL ON public.contact_events TO service_role;
ALTER TABLE public.contact_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ce_public_insert" ON public.contact_events FOR INSERT TO anon, authenticated WITH CHECK (length(event_type) <= 60);
CREATE POLICY "ce_admin_select" ON public.contact_events FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE INDEX ce_created_idx ON public.contact_events (created_at DESC);

-- chatbot
CREATE TABLE public.chat_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  anonymous_session_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT now() + interval '30 days'
);
GRANT INSERT ON public.chat_sessions TO anon;
GRANT SELECT, INSERT ON public.chat_sessions TO authenticated;
GRANT ALL ON public.chat_sessions TO service_role;
ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cs_public_insert" ON public.chat_sessions FOR INSERT TO anon, authenticated WITH CHECK (length(anonymous_session_id) <= 64);
CREATE POLICY "cs_admin_select" ON public.chat_sessions FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE INDEX cs_created_idx ON public.chat_sessions (created_at DESC);

CREATE TABLE public.chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.chat_sessions(id) ON DELETE CASCADE,
  role text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.chat_messages TO anon;
GRANT SELECT, INSERT ON public.chat_messages TO authenticated;
GRANT ALL ON public.chat_messages TO service_role;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cm_public_insert" ON public.chat_messages FOR INSERT TO anon, authenticated WITH CHECK (role IN ('user','assistant') AND length(message) <= 4000);
CREATE POLICY "cm_admin_select" ON public.chat_messages FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE INDEX cm_session_idx ON public.chat_messages (session_id);

-- privacy requests
CREATE TABLE public.privacy_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_type text NOT NULL,
  email text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'Open',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.privacy_requests TO anon;
GRANT SELECT, INSERT, UPDATE ON public.privacy_requests TO authenticated;
GRANT ALL ON public.privacy_requests TO service_role;
ALTER TABLE public.privacy_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "pr_public_insert" ON public.privacy_requests FOR INSERT TO anon, authenticated WITH CHECK (length(email) BETWEEN 5 AND 255 AND length(request_type) <= 60 AND (description IS NULL OR length(description) <= 2000) AND status = 'Open');
CREATE POLICY "pr_admin_select" ON public.privacy_requests FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE POLICY "pr_admin_update" ON public.privacy_requests FOR UPDATE TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));

-- audit logs
CREATE TABLE public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid,
  action text NOT NULL,
  resource_type text,
  resource_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.audit_logs TO authenticated;
GRANT ALL ON public.audit_logs TO service_role;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "al_admin_insert" ON public.audit_logs FOR INSERT TO authenticated WITH CHECK (public.is_admin(auth.uid()) AND admin_id = auth.uid());
CREATE POLICY "al_admin_select" ON public.audit_logs FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE INDEX al_created_idx ON public.audit_logs (created_at DESC);

-- seed settings
INSERT INTO public.site_settings (key, value, label) VALUES
  ('business_name','Sun_Era Solar Solutions','Business name'),
  ('phone','+917887777112','Phone (dial format)'),
  ('phone_display','+91 78877 77112','Phone (display)'),
  ('whatsapp','917887777112','WhatsApp number'),
  ('email','sunera7524@gmail.com','Email'),
  ('address','Yogeshwar Building, Sangram Gali, Niphad, Nashik, Maharashtra – 422303','Address'),
  ('chat_retention_days','30','Chat retention (days)'),
  ('analytics_retention_days','400','Analytics retention (days)');

-- seed FAQ
INSERT INTO public.faq (question, answer, category, sort_order) VALUES
  ('What services does Sun_Era provide?','Sun_Era Solar Solutions provides on-grid solar systems, off-grid solar systems, solar street lights and house wiring.','Services',1),
  ('What is an on-grid solar system?','An on-grid (grid-tied) solar system works together with the electricity grid. Solar power generated during the day is used in your premises, and the system is connected to the grid through a net meter. It does not include battery storage.','Solar',2),
  ('What is an off-grid solar system?','An off-grid solar system operates independently of the electricity grid and uses battery storage so that stored solar energy can be used when the sun is not available. Sizing depends on your requirement.','Solar',3),
  ('What is included in the 3KW system?','Based on the supplied 2026–27 proposal, the 3KW on-grid rooftop system includes 6 × 540W Mono Bi-Facial solar panels and 1 × 3KW single-phase inverter, along with the balance-of-system components required for installation.','3KW Proposal',4),
  ('What panels are available?','The supplied proposal lists Adani, Waaree and Vikram as panel options (540W, Mono Bi-Facial).','3KW Proposal',5),
  ('What inverter options are available?','The supplied proposal lists Growatt, Polycab and V-Sole as 3KW single-phase inverter options.','3KW Proposal',6),
  ('What is the listed 3KW price?','As per the supplied proposal: system price ₹1,83,000 + GST ₹21,960 = ₹2,04,960, plus net meter licensing charges ₹10,000, giving a cost to customer of ₹2,14,960. The listed MNRE subsidy is ₹78,000, giving an effective price of ₹1,36,960 after the listed subsidy. Pricing and subsidy information may change — please contact us to confirm the latest quotation and eligibility.','Pricing',7),
  ('What warranty is mentioned?','The supplied proposal mentions a panel warranty of 12 years / 30 years and an inverter product warranty of 7 years. These are separate warranty statements as listed in the proposal.','Warranty',8),
  ('What is the payment schedule?','As stated in the supplied proposal: 20% advance at the time of order, 70% on material readiness, 5% on complete installation and 5% on net meter installation by DISCOM. Payment mode: account payee cheque or online.','Pricing',9),
  ('How can I contact Sun_Era?','You can call +91 78877 77112, message us on WhatsApp, email sunera7524@gmail.com, or submit the enquiry form on this website. Our address is Yogeshwar Building, Sangram Gali, Niphad, Nashik, Maharashtra – 422303.','Contact',10);

-- seed knowledge base
INSERT INTO public.knowledge_base (category, title, content, approved) VALUES
  ('Business','Business details','Sun_Era Solar Solutions. Phone: +91 78877 77112. Email: sunera7524@gmail.com. Address: Yogeshwar Building, Sangram Gali, Niphad, Nashik, Maharashtra – 422303.',true),
  ('Services','Services offered','Sun_Era Solar Solutions offers: On-Grid Solar Systems, Off-Grid Solar Systems, Solar Street Lights, House Wiring.',true),
  ('Solar','On-grid solar','An on-grid solar system is connected to the electricity grid through a net meter. Solar energy generated is used on site and the system works alongside the grid. It does not use battery storage.',true),
  ('Solar','Off-grid solar','An off-grid solar system works independently of the grid and uses batteries to store solar energy for use when the sun is not available.',true),
  ('Solar','Solar street lights','Sun_Era supplies and installs solar street lights as a standalone solar solution.',true),
  ('Services','House wiring','Sun_Era provides house wiring as a separate electrical service.',true),
  ('Components','Solar system components','A solar system as described in the supplied material includes: PV Module / Panel, Module Mounting Structure, Cables, AC Distribution Box, DC Distribution Box, Solar Grid-Tied Inverter, Earthing System, Net Meter, Lightning Arrestor.',true),
  ('Quality','Component quality points','Points from the supplied material: Tier-1 solar modules, MonoPERC half-cut technology, manufacturer warranty, performance warranty, high-efficiency modules, global OEM inverter options, real-time monitoring, quality mounting structures, maintenance accessibility. These are descriptions of the offering, not guarantees.',true),
  ('3KW Proposal','3KW on-grid rooftop system','Based on the supplied 2026–27 proposal: Solar panels 540W, quantity 6, type Mono Bi-Facial, panel options Adani / Waaree / Vikram. Inverter 3KW, quantity 1, single phase, inverter options Growatt / Polycab / V-Sole.',true),
  ('Pricing','3KW proposal price','Based on the supplied proposal: System Price ₹1,83,000. GST ₹21,960. System Total ₹2,04,960. Net Meter Licensing Charges ₹10,000. Cost to Customer ₹2,14,960. Listed MNRE Subsidy ₹78,000. Effective Price After Listed Subsidy ₹1,36,960. Pricing and subsidy information is based on the supplied proposal and may change. The subsidy is not guaranteed and eligibility must be confirmed with Sun_Era Solar Solutions.',true),
  ('Pricing','Payment terms','Payment terms stated in the supplied proposal: 20% advance at the time of order, 70% on material readiness, 5% on complete installation, 5% on net meter installation by DISCOM. Payment mode: account payee cheque or online.',true),
  ('Warranty','Warranty','Warranty information from the supplied proposal: Panel warranty 12 Years / 30 Years. Inverter product warranty 7 Years. These are separate statements from the proposal and should not be combined.',true);

-- retention cleanup
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE OR REPLACE FUNCTION public.purge_expired_data() RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  DELETE FROM public.chat_sessions WHERE expires_at < now();
  DELETE FROM public.page_views WHERE created_at < now() - interval '400 days';
  DELETE FROM public.analytics_events WHERE created_at < now() - interval '400 days';
  DELETE FROM public.contact_events WHERE created_at < now() - interval '400 days';
END; $$;
SELECT cron.schedule('sunera-purge-expired-data','30 2 * * *', $$SELECT public.purge_expired_data();$$);