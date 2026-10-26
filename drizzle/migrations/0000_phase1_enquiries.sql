-- Roles
CREATE TYPE public.app_role AS ENUM ('admin');
CREATE TYPE public.enquiry_status AS ENUM ('new','contacted','quoted','converted','closed');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Admin allowlist: an email listed here is granted admin when its account is created.
CREATE TABLE public.admin_allowlist (
  email text PRIMARY KEY CHECK (email = lower(email)),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.admin_allowlist TO service_role;
ALTER TABLE public.admin_allowlist ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.grant_allowlisted_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.email IS NOT NULL AND EXISTS (SELECT 1 FROM public.admin_allowlist WHERE email = lower(NEW.email)) THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER on_auth_user_created_grant_admin
AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.grant_allowlisted_admin();

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

-- Service catalogue
CREATE TABLE public.service_catalog (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  is_active boolean NOT NULL DEFAULT true,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.service_catalog TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.service_catalog TO authenticated;
GRANT ALL ON public.service_catalog TO service_role;
ALTER TABLE public.service_catalog ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads active services" ON public.service_catalog FOR SELECT TO anon, authenticated USING (is_active OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage services" ON public.service_catalog FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER service_catalog_updated BEFORE UPDATE ON public.service_catalog FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
INSERT INTO public.service_catalog (name, slug, description, display_order) VALUES
 ('Cleaning','cleaning','Domestic, end-of-tenancy, after-builders, office and short-let cleaning.',1),
 ('Moving assistance','moving-assistance','Help with packing, loading and moving.',2),
 ('Car detailing','car-detailing','Interior and exterior vehicle detailing.',3),
 ('Garden maintenance','garden-maintenance','Lawn, hedge and general garden upkeep.',4);

-- Quote requests
CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 30),
  service_category text NOT NULL CHECK (char_length(service_category) <= 60),
  postcode text CHECK (postcode IS NULL OR char_length(postcode) <= 10),
  property_address text CHECK (property_address IS NULL OR char_length(property_address) <= 300),
  project_description text NOT NULL CHECK (char_length(project_description) BETWEEN 10 AND 2000),
  status public.enquiry_status NOT NULL DEFAULT 'new',
  internal_notes text CHECK (internal_notes IS NULL OR char_length(internal_notes) <= 5000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX quote_requests_created_idx ON public.quote_requests (created_at DESC);
CREATE INDEX quote_requests_status_idx ON public.quote_requests (status);
CREATE INDEX quote_requests_email_idx ON public.quote_requests (lower(email));
GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT SELECT, UPDATE ON public.quote_requests TO authenticated;
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public submits new quote" ON public.quote_requests FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'new' AND internal_notes IS NULL);
CREATE POLICY "Admins read quotes" ON public.quote_requests FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins update quotes" ON public.quote_requests FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER quote_requests_updated BEFORE UPDATE ON public.quote_requests FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Contact messages
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 30),
  enquiry_category text NOT NULL CHECK (char_length(enquiry_category) <= 60),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 2000),
  status public.enquiry_status NOT NULL DEFAULT 'new',
  internal_notes text CHECK (internal_notes IS NULL OR char_length(internal_notes) <= 5000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX contact_messages_created_idx ON public.contact_messages (created_at DESC);
CREATE INDEX contact_messages_status_idx ON public.contact_messages (status);
CREATE INDEX contact_messages_email_idx ON public.contact_messages (lower(email));
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT, UPDATE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public submits new message" ON public.contact_messages FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'new' AND internal_notes IS NULL);
CREATE POLICY "Admins read messages" ON public.contact_messages FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins update messages" ON public.contact_messages FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER contact_messages_updated BEFORE UPDATE ON public.contact_messages FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Spam throttle: max 5 submissions per email per hour per table
CREATE OR REPLACE FUNCTION public.throttle_enquiries()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n integer;
BEGIN
  EXECUTE format('SELECT count(*) FROM public.%I WHERE lower(email) = lower($1) AND created_at > now() - interval ''1 hour''', TG_TABLE_NAME)
    INTO n USING NEW.email;
  IF n >= 5 THEN RAISE EXCEPTION 'rate_limited' USING ERRCODE = 'P0001'; END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER quote_requests_throttle BEFORE INSERT ON public.quote_requests FOR EACH ROW EXECUTE FUNCTION public.throttle_enquiries();
CREATE TRIGGER contact_messages_throttle BEFORE INSERT ON public.contact_messages FOR EACH ROW EXECUTE FUNCTION public.throttle_enquiries();

REVOKE EXECUTE ON FUNCTION public.throttle_enquiries() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.grant_allowlisted_admin() FROM anon, authenticated, public;