// User and Profile types
export type UserRole = 'super_admin' | 'admin' | 'teacher' | 'member' | 'auditor';

export interface Profile {
  id: string;
  username: string;
  email: string | null;
  phone: string | null;
  full_name: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

// Member types
export type MembershipType = 'regular' | 'family' | 'student' | 'senior';
export type MemberStatus = 'active' | 'inactive';

export interface Member {
  id: string;
  member_id: string;
  full_name: string;
  guardian_name: string | null;
  gender: string | null;
  date_of_birth: string | null;
  mobile_number: string | null;
  address: string | null;
  membership_type: MembershipType;
  family_group: string | null;
  status: MemberStatus;
  user_id: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

// Transaction types
export type DonationType = 
  | 'monthly_chanda' 
  | 'yearly_chanda' 
  | 'zakat' 
  | 'sadaqah' 
  | 'ramadan' 
  | 'building_fund' 
  | 'emergency_fund' 
  | 'other';

export type PaymentMode = 'cash' | 'online';

export interface Transaction {
  id: string;
  transaction_id: string;
  date: string;
  member_id: string | null;
  is_anonymous: boolean;
  amount: number;
  purpose: DonationType;
  payment_mode: PaymentMode;
  payment_reference: string | null;
  payment_screenshot_url: string | null;
  remarks: string | null;
  entered_by: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  member?: Member;
}

// Kids Makhtab types
export interface KidsMakhtabStudent {
  id: string;
  student_name: string;
  age: number | null;
  parent_name: string;
  parent_mobile: string;
  class_level: string | null;
  teacher_id: string | null;
  monthly_fee: number | null;
  status: MemberStatus;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  teacher?: Profile;
}

export interface KidsMakhtabAttendance {
  id: string;
  student_id: string;
  date: string;
  present: boolean;
  remarks: string | null;
  marked_by: string | null;
  created_at: string;
  student?: KidsMakhtabStudent;
}

export interface KidsMakhtabFee {
  id: string;
  student_id: string;
  month: string;
  amount: number;
  paid: boolean;
  payment_date: string | null;
  payment_mode: PaymentMode | null;
  remarks: string | null;
  recorded_by: string | null;
  created_at: string;
  updated_at: string;
  student?: KidsMakhtabStudent;
}

// Women Makhtab types
export interface WomenMakhtabStudent {
  id: string;
  student_name: string;
  age_group: string | null;
  batch: string | null;
  timing: string | null;
  ustadah_id: string | null;
  status: MemberStatus;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  ustadah?: Profile;
}

export interface WomenMakhtabAttendance {
  id: string;
  student_id: string;
  date: string;
  present: boolean;
  remarks: string | null;
  marked_by: string | null;
  created_at: string;
  student?: WomenMakhtabStudent;
}

// Activity types
export interface Activity {
  id: string;
  activity_name: string;
  activity_type: string;
  date: string;
  description: string | null;
  participants: string | null;
  expenses: number | null;
  donations_received: number | null;
  remarks: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

// Book types
export type BookCategory = 'quran' | 'hadees' | 'makhtab' | 'general';
export type BookCondition = 'good' | 'damaged';
export type IssueStatus = 'issued' | 'returned' | 'lost';

export interface Book {
  id: string;
  book_id: string;
  title: string;
  author: string | null;
  category: BookCategory;
  language: string | null;
  total_quantity: number;
  available_quantity: number;
  shelf_location: string | null;
  condition: BookCondition;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface BookIssue {
  id: string;
  book_id: string;
  issued_to_type: string;
  issued_to_id: string | null;
  issued_to_name: string;
  issue_date: string;
  expected_return_date: string;
  returned_date: string | null;
  status: IssueStatus;
  remarks: string | null;
  issued_by: string | null;
  created_at: string;
  updated_at: string;
  book?: Book;
}

// Asset types
export type AssetCategory = 'utensil' | 'kitchen' | 'event' | 'utility';
export type AssetCondition = 'good' | 'repair' | 'damaged';

export interface Asset {
  id: string;
  asset_id: string;
  asset_name: string;
  category: AssetCategory;
  quantity: number;
  available_quantity: number;
  storage_location: string | null;
  condition: AssetCondition;
  purchase_date: string | null;
  purchase_cost: number | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface AssetIssue {
  id: string;
  asset_id: string;
  issued_for: string;
  quantity_issued: number;
  issue_date: string;
  return_date: string | null;
  quantity_returned: number | null;
  quantity_damaged: number;
  quantity_missing: number;
  remarks: string | null;
  issued_by: string | null;
  created_at: string;
  updated_at: string;
  asset?: Asset;
}

// Audit log types
export interface AuditLog {
  id: string;
  table_name: string;
  record_id: string;
  action: string;
  old_data: Record<string, unknown> | null;
  new_data: Record<string, unknown> | null;
  changed_by: string | null;
  changed_at: string;
  user?: Profile;
}

// Dashboard stats types
export interface DashboardStats {
  totalMembers: number;
  activeMembers: number;
  totalDonationsThisMonth: number;
  totalDonationsThisYear: number;
  kidsStudents: number;
  womenStudents: number;
  booksIssued: number;
  assetsInUse: number;
}
