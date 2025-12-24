-- Create user role enum
CREATE TYPE user_role AS ENUM ('super_admin', 'admin', 'teacher', 'member', 'auditor');

-- Create membership type enum
CREATE TYPE membership_type AS ENUM ('regular', 'family', 'student', 'senior');

-- Create member status enum
CREATE TYPE member_status AS ENUM ('active', 'inactive');

-- Create donation type enum
CREATE TYPE donation_type AS ENUM ('monthly_chanda', 'yearly_chanda', 'zakat', 'sadaqah', 'ramadan', 'building_fund', 'emergency_fund', 'other');

-- Create payment mode enum
CREATE TYPE payment_mode AS ENUM ('cash', 'online');

-- Create book category enum
CREATE TYPE book_category AS ENUM ('quran', 'hadees', 'makhtab', 'general');

-- Create book condition enum
CREATE TYPE book_condition AS ENUM ('good', 'damaged');

-- Create issue status enum
CREATE TYPE issue_status AS ENUM ('issued', 'returned', 'lost');

-- Create asset category enum
CREATE TYPE asset_category AS ENUM ('utensil', 'kitchen', 'event', 'utility');

-- Create asset condition enum
CREATE TYPE asset_condition AS ENUM ('good', 'repair', 'damaged');

-- Create profiles table (synced with auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  email TEXT,
  phone TEXT,
  full_name TEXT,
  role user_role NOT NULL DEFAULT 'member',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create members table
CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  guardian_name TEXT,
  gender TEXT,
  date_of_birth DATE,
  mobile_number TEXT,
  address TEXT,
  membership_type membership_type NOT NULL DEFAULT 'regular',
  family_group TEXT,
  status member_status NOT NULL DEFAULT 'active',
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Create transactions table
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id TEXT UNIQUE NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  member_id UUID REFERENCES members(id) ON DELETE SET NULL,
  is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  amount DECIMAL(10, 2) NOT NULL,
  purpose donation_type NOT NULL,
  payment_mode payment_mode NOT NULL,
  payment_reference TEXT,
  payment_screenshot_url TEXT,
  remarks TEXT,
  entered_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Create kids_makhtab_students table
CREATE TABLE kids_makhtab_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name TEXT NOT NULL,
  age INTEGER,
  parent_name TEXT NOT NULL,
  parent_mobile TEXT NOT NULL,
  class_level TEXT,
  teacher_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  monthly_fee DECIMAL(10, 2),
  status member_status NOT NULL DEFAULT 'active',
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Create kids_makhtab_attendance table
CREATE TABLE kids_makhtab_attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES kids_makhtab_students(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  present BOOLEAN NOT NULL DEFAULT TRUE,
  remarks TEXT,
  marked_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(student_id, date)
);

-- Create kids_makhtab_fees table
CREATE TABLE kids_makhtab_fees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES kids_makhtab_students(id) ON DELETE CASCADE,
  month DATE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  paid BOOLEAN NOT NULL DEFAULT FALSE,
  payment_date DATE,
  payment_mode payment_mode,
  remarks TEXT,
  recorded_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create women_makhtab_students table
CREATE TABLE women_makhtab_students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name TEXT NOT NULL,
  age_group TEXT,
  batch TEXT,
  timing TEXT,
  ustadah_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  status member_status NOT NULL DEFAULT 'active',
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Create women_makhtab_attendance table
CREATE TABLE women_makhtab_attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES women_makhtab_students(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  present BOOLEAN NOT NULL DEFAULT TRUE,
  remarks TEXT,
  marked_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(student_id, date)
);

-- Create activities table
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_name TEXT NOT NULL,
  activity_type TEXT NOT NULL,
  date DATE NOT NULL,
  description TEXT,
  participants TEXT,
  expenses DECIMAL(10, 2),
  donations_received DECIMAL(10, 2),
  remarks TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Create books table
CREATE TABLE books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  author TEXT,
  category book_category NOT NULL,
  language TEXT,
  total_quantity INTEGER NOT NULL DEFAULT 1,
  available_quantity INTEGER NOT NULL DEFAULT 1,
  shelf_location TEXT,
  condition book_condition NOT NULL DEFAULT 'good',
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Create book_issues table
CREATE TABLE book_issues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id UUID REFERENCES books(id) ON DELETE CASCADE,
  issued_to_type TEXT NOT NULL,
  issued_to_id UUID,
  issued_to_name TEXT NOT NULL,
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  expected_return_date DATE NOT NULL,
  returned_date DATE,
  status issue_status NOT NULL DEFAULT 'issued',
  remarks TEXT,
  issued_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create assets table
CREATE TABLE assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_id TEXT UNIQUE NOT NULL,
  asset_name TEXT NOT NULL,
  category asset_category NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  available_quantity INTEGER NOT NULL DEFAULT 1,
  storage_location TEXT,
  condition asset_condition NOT NULL DEFAULT 'good',
  purchase_date DATE,
  purchase_cost DECIMAL(10, 2),
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Create asset_issues table
CREATE TABLE asset_issues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_id UUID REFERENCES assets(id) ON DELETE CASCADE,
  issued_for TEXT NOT NULL,
  quantity_issued INTEGER NOT NULL,
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  return_date DATE,
  quantity_returned INTEGER,
  quantity_damaged INTEGER DEFAULT 0,
  quantity_missing INTEGER DEFAULT 0,
  remarks TEXT,
  issued_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create audit_logs table
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name TEXT NOT NULL,
  record_id UUID NOT NULL,
  action TEXT NOT NULL,
  old_data JSONB,
  new_data JSONB,
  changed_by UUID REFERENCES profiles(id),
  changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_members_status ON members(status) WHERE deleted_at IS NULL;
CREATE INDEX idx_members_user_id ON members(user_id);
CREATE INDEX idx_transactions_date ON transactions(date) WHERE deleted_at IS NULL;
CREATE INDEX idx_transactions_member_id ON transactions(member_id);
CREATE INDEX idx_kids_attendance_date ON kids_makhtab_attendance(date);
CREATE INDEX idx_women_attendance_date ON women_makhtab_attendance(date);
CREATE INDEX idx_book_issues_status ON book_issues(status);
CREATE INDEX idx_asset_issues_return_date ON asset_issues(return_date);
CREATE INDEX idx_audit_logs_table_record ON audit_logs(table_name, record_id);

-- Create function to generate member ID
CREATE OR REPLACE FUNCTION generate_member_id()
RETURNS TEXT AS $$
DECLARE
  next_id INTEGER;
  new_member_id TEXT;
BEGIN
  SELECT COALESCE(MAX(CAST(SUBSTRING(member_id FROM 4) AS INTEGER)), 0) + 1
  INTO next_id
  FROM members
  WHERE member_id ~ '^MEM[0-9]+$';
  
  new_member_id := 'MEM' || LPAD(next_id::TEXT, 4, '0');
  RETURN new_member_id;
END;
$$ LANGUAGE plpgsql;

-- Create function to generate transaction ID
CREATE OR REPLACE FUNCTION generate_transaction_id()
RETURNS TEXT AS $$
DECLARE
  next_id INTEGER;
  new_transaction_id TEXT;
BEGIN
  SELECT COALESCE(MAX(CAST(SUBSTRING(transaction_id FROM 4) AS INTEGER)), 0) + 1
  INTO next_id
  FROM transactions
  WHERE transaction_id ~ '^TXN[0-9]+$';
  
  new_transaction_id := 'TXN' || LPAD(next_id::TEXT, 6, '0');
  RETURN new_transaction_id;
END;
$$ LANGUAGE plpgsql;

-- Create function to generate book ID
CREATE OR REPLACE FUNCTION generate_book_id()
RETURNS TEXT AS $$
DECLARE
  next_id INTEGER;
  new_book_id TEXT;
BEGIN
  SELECT COALESCE(MAX(CAST(SUBSTRING(book_id FROM 4) AS INTEGER)), 0) + 1
  INTO next_id
  FROM books
  WHERE book_id ~ '^BK[0-9]+$';
  
  new_book_id := 'BK' || LPAD(next_id::TEXT, 4, '0');
  RETURN new_book_id;
END;
$$ LANGUAGE plpgsql;

-- Create function to generate asset ID
CREATE OR REPLACE FUNCTION generate_asset_id()
RETURNS TEXT AS $$
DECLARE
  next_id INTEGER;
  new_asset_id TEXT;
BEGIN
  SELECT COALESCE(MAX(CAST(SUBSTRING(asset_id FROM 4) AS INTEGER)), 0) + 1
  INTO next_id
  FROM assets
  WHERE asset_id ~ '^AST[0-9]+$';
  
  new_asset_id := 'AST' || LPAD(next_id::TEXT, 4, '0');
  RETURN new_asset_id;
END;
$$ LANGUAGE plpgsql;

-- Create trigger function to auto-generate IDs
CREATE OR REPLACE FUNCTION set_auto_id()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_TABLE_NAME = 'members' AND (NEW.member_id IS NULL OR NEW.member_id = '') THEN
    NEW.member_id := generate_member_id();
  ELSIF TG_TABLE_NAME = 'transactions' AND (NEW.transaction_id IS NULL OR NEW.transaction_id = '') THEN
    NEW.transaction_id := generate_transaction_id();
  ELSIF TG_TABLE_NAME = 'books' AND (NEW.book_id IS NULL OR NEW.book_id = '') THEN
    NEW.book_id := generate_book_id();
  ELSIF TG_TABLE_NAME = 'assets' AND (NEW.asset_id IS NULL OR NEW.asset_id = '') THEN
    NEW.asset_id := generate_asset_id();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for auto-generating IDs
CREATE TRIGGER set_member_id BEFORE INSERT ON members
  FOR EACH ROW EXECUTE FUNCTION set_auto_id();

CREATE TRIGGER set_transaction_id BEFORE INSERT ON transactions
  FOR EACH ROW EXECUTE FUNCTION set_auto_id();

CREATE TRIGGER set_book_id BEFORE INSERT ON books
  FOR EACH ROW EXECUTE FUNCTION set_auto_id();

CREATE TRIGGER set_asset_id BEFORE INSERT ON assets
  FOR EACH ROW EXECUTE FUNCTION set_auto_id();

-- Create trigger function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_members_updated_at BEFORE UPDATE ON members
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON transactions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_kids_students_updated_at BEFORE UPDATE ON kids_makhtab_students
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_women_students_updated_at BEFORE UPDATE ON women_makhtab_students
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_activities_updated_at BEFORE UPDATE ON activities
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_books_updated_at BEFORE UPDATE ON books
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_book_issues_updated_at BEFORE UPDATE ON book_issues
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_asset_issues_updated_at BEFORE UPDATE ON asset_issues
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  INSERT INTO profiles (id, username, email, phone, role)
  VALUES (
    NEW.id,
    SPLIT_PART(NEW.email, '@', 1),
    NEW.email,
    NEW.phone,
    CASE WHEN user_count = 0 THEN 'super_admin'::user_role ELSE 'member'::user_role END
  );
  
  RETURN NEW;
END;
$$;

-- Create trigger to sync auth.users with profiles
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL)
  EXECUTE FUNCTION handle_new_user();

-- Create helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(uid UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role IN ('super_admin', 'admin')
  );
$$;

-- Create helper function to check if user is teacher
CREATE OR REPLACE FUNCTION is_teacher(uid UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'teacher'
  );
$$;

-- Create public profiles view
CREATE VIEW public_profiles AS
  SELECT id, username, full_name, role FROM profiles;

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE kids_makhtab_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE kids_makhtab_attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE kids_makhtab_fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE women_makhtab_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE women_makhtab_attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE book_issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Admins have full access to profiles" ON profiles
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id)
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()));

-- Members policies
CREATE POLICY "Admins have full access to members" ON members
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Members can view active members" ON members
  FOR SELECT TO authenticated USING (status = 'active' AND deleted_at IS NULL);

CREATE POLICY "Members can view their own record" ON members
  FOR SELECT TO authenticated USING (user_id = auth.uid());

-- Transactions policies
CREATE POLICY "Admins have full access to transactions" ON transactions
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Members can view their own transactions" ON transactions
  FOR SELECT TO authenticated USING (
    member_id IN (SELECT id FROM members WHERE user_id = auth.uid())
  );

CREATE POLICY "Members can insert their own transactions" ON transactions
  FOR INSERT TO authenticated WITH CHECK (
    member_id IN (SELECT id FROM members WHERE user_id = auth.uid())
  );

-- Kids Makhtab policies
CREATE POLICY "Admins and teachers have full access to kids students" ON kids_makhtab_students
  FOR ALL TO authenticated USING (is_admin(auth.uid()) OR is_teacher(auth.uid()));

CREATE POLICY "Admins and teachers have full access to kids attendance" ON kids_makhtab_attendance
  FOR ALL TO authenticated USING (is_admin(auth.uid()) OR is_teacher(auth.uid()));

CREATE POLICY "Admins and teachers have full access to kids fees" ON kids_makhtab_fees
  FOR ALL TO authenticated USING (is_admin(auth.uid()) OR is_teacher(auth.uid()));

-- Women Makhtab policies
CREATE POLICY "Admins and teachers have full access to women students" ON women_makhtab_students
  FOR ALL TO authenticated USING (is_admin(auth.uid()) OR is_teacher(auth.uid()));

CREATE POLICY "Admins and teachers have full access to women attendance" ON women_makhtab_attendance
  FOR ALL TO authenticated USING (is_admin(auth.uid()) OR is_teacher(auth.uid()));

-- Activities policies
CREATE POLICY "Admins have full access to activities" ON activities
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All authenticated users can view activities" ON activities
  FOR SELECT TO authenticated USING (deleted_at IS NULL);

-- Books policies
CREATE POLICY "Admins have full access to books" ON books
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All authenticated users can view books" ON books
  FOR SELECT TO authenticated USING (deleted_at IS NULL);

CREATE POLICY "Admins have full access to book issues" ON book_issues
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view their own book issues" ON book_issues
  FOR SELECT TO authenticated USING (
    issued_to_id = auth.uid() OR is_admin(auth.uid())
  );

-- Assets policies
CREATE POLICY "Admins have full access to assets" ON assets
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All authenticated users can view assets" ON assets
  FOR SELECT TO authenticated USING (deleted_at IS NULL);

CREATE POLICY "Admins have full access to asset issues" ON asset_issues
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- Audit logs policies
CREATE POLICY "Admins and auditors can view audit logs" ON audit_logs
  FOR SELECT TO authenticated USING (
    is_admin(auth.uid()) OR 
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'auditor')
  );