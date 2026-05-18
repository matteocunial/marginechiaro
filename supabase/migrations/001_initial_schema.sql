-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  full_name TEXT,
  company_name TEXT NOT NULL DEFAULT '',
  company_sector TEXT,
  company_vat TEXT,
  company_size TEXT,
  primary_goal TEXT,
  logo_url TEXT,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  preferred_theme TEXT DEFAULT 'dark',
  preferred_date_format TEXT DEFAULT 'DD/MM/YYYY'
);

-- Categories table (income and expense categories)
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  color TEXT,
  sort_order INTEGER DEFAULT 0,
  UNIQUE(user_id, name, type)
);

-- Clients table
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  vat_number TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  notes TEXT,
  is_archived BOOLEAN DEFAULT FALSE
);

-- Income entries table
CREATE TABLE income_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  date DATE NOT NULL,
  description TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  client_name_free TEXT,
  status TEXT NOT NULL DEFAULT 'collected' CHECK (status IN ('collected', 'pending', 'partial')),
  amount_collected NUMERIC(12,2),
  expected_date DATE,
  payment_method TEXT CHECK (payment_method IN ('cash', 'transfer', 'pos', 'check', 'other')),
  notes TEXT
);

-- Expense entries table
CREATE TABLE expense_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  date DATE NOT NULL,
  description TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  supplier TEXT,
  is_recurring BOOLEAN DEFAULT FALSE,
  recurrence_frequency TEXT CHECK (recurrence_frequency IN ('monthly', 'quarterly', 'yearly')),
  next_occurrence DATE,
  is_tax_deductible BOOLEAN DEFAULT FALSE,
  notes TEXT
);

-- User sessions log table
CREATE TABLE user_sessions_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_active TIMESTAMPTZ DEFAULT NOW(),
  user_agent TEXT,
  ip_hash TEXT
);

-- Create indexes for performance
CREATE INDEX idx_income_user_date ON income_entries(user_id, date DESC);
CREATE INDEX idx_expense_user_date ON expense_entries(user_id, date DESC);
CREATE INDEX idx_income_user_client ON income_entries(user_id, client_id);
CREATE INDEX idx_income_user_status ON income_entries(user_id, status);
CREATE INDEX idx_categories_user ON categories(user_id, type);
CREATE INDEX idx_clients_user ON clients(user_id);

-- Create function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER trg_profiles_updated BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_clients_updated BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_income_updated BEFORE UPDATE ON income_entries FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_expense_updated BEFORE UPDATE ON expense_entries FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE income_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE expense_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions_log ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for categories
CREATE POLICY "Users can CRUD own categories"
  ON categories FOR ALL USING (auth.uid() = user_id);

-- RLS Policies for clients
CREATE POLICY "Users can CRUD own clients"
  ON clients FOR ALL USING (auth.uid() = user_id);

-- RLS Policies for income entries
CREATE POLICY "Users can CRUD own income entries"
  ON income_entries FOR ALL USING (auth.uid() = user_id);

-- RLS Policies for expense entries
CREATE POLICY "Users can CRUD own expense entries"
  ON expense_entries FOR ALL USING (auth.uid() = user_id);

-- RLS Policies for user sessions log
CREATE POLICY "Users can view own sessions"
  ON user_sessions_log FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own sessions"
  ON user_sessions_log FOR DELETE USING (auth.uid() = user_id);

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Insert default categories for new users
CREATE OR REPLACE FUNCTION insert_default_categories(user_id UUID, sector TEXT)
RETURNS VOID AS $$
DECLARE
  default_income_categories TEXT[];
  default_expense_categories TEXT[];
  cat TEXT;
BEGIN
  -- Set default categories based on sector
  IF sector = 'Artigianato' THEN
    default_income_categories := ARRAY['Vendita prodotti', 'Manodopera', 'Consulenze', 'Altro'];
    default_expense_categories := ARRAY['Materie prime', 'Attrezzature', 'Affitto', 'Utenze', 'Trasporti', 'Personale', 'Altro'];
  ELSIF sector = 'Commercio' THEN
    default_income_categories := ARRAY['Vendita al dettaglio', 'Vendita allingrosso', 'Online', 'Altro'];
    default_expense_categories := ARRAY['Acquisto merce', 'Affitto negozio', 'Marketing', 'Personale', 'Utenze', 'Altro'];
  ELSIF sector = 'Servizi' THEN
    default_income_categories := ARRAY['Consulenze', 'Formazione', 'Abbonamenti', 'Altro'];
    default_expense_categories := ARRAY['Software', 'Marketing', 'Affitto ufficio', 'Utenze', 'Personale', 'Altro'];
  ELSIF sector = 'Edilizia' THEN
    default_income_categories := ARRAY['Lavori edili', 'Ristrutturazioni', 'Manutenzione', 'Altro'];
    default_expense_categories := ARRAY['Materiali da costruzione', 'Attrezzature', 'Trasporti', 'Personale', 'Sicurezza', 'Altro'];
  ELSIF sector = 'Ristorazione' THEN
    default_income_categories := ARRAY['Pasti al tavolo', 'Asporto', 'Delivery', 'Eventi', 'Altro'];
    default_expense_categories := ARRAY['Materie prime food', 'Beverage', 'Personale', 'Affitto locale', 'Utenze', 'Altro'];
  ELSIF sector = 'Professionale' THEN
    default_income_categories := ARRAY['Parcella professionale', 'Consulenze', 'Formazione', 'Altro'];
    default_expense_categories := ARRAY['Software', 'Marketing', 'Affitto studio', 'Utenze', 'Assicurazioni', 'Altro'];
  ELSE
    default_income_categories := ARRAY['Vendite', 'Servizi', 'Altro'];
    default_expense_categories := ARRAY['Acquisti', 'Affitto', 'Utenze', 'Personale', 'Marketing', 'Altro'];
  END IF;

  -- Insert income categories
  FOREACH cat IN ARRAY default_income_categories
  LOOP
    INSERT INTO categories (user_id, name, type, sort_order)
    VALUES (user_id, cat, 'income', array_position(default_income_categories, cat));
  END LOOP;

  -- Insert expense categories
  FOREACH cat IN ARRAY default_expense_categories
  LOOP
    INSERT INTO categories (user_id, name, type, sort_order)
    VALUES (user_id, cat, 'expense', array_position(default_expense_categories, cat));
  END LOOP;
END;
$$ LANGUAGE plpgsql;
