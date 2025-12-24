import { supabase } from './supabase';
import type {
  Profile,
  Member,
  Transaction,
  KidsMakhtabStudent,
  KidsMakhtabAttendance,
  KidsMakhtabFee,
  WomenMakhtabStudent,
  WomenMakhtabAttendance,
  Activity,
  Book,
  BookIssue,
  Asset,
  AssetIssue,
  AuditLog,
  DashboardStats,
} from '@/types/types';

// Profile API
export const profileApi = {
  async getProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }
    return data;
  },

  async getAllProfiles(): Promise<Profile[]> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching profiles:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async updateProfile(id: string, updates: Partial<Profile>): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating profile:', error);
      return null;
    }
    return data;
  },

  async updateUserRole(userId: string, role: string): Promise<boolean> {
    const { error } = await supabase
      .from('profiles')
      .update({ role })
      .eq('id', userId);

    if (error) {
      console.error('Error updating user role:', error);
      return false;
    }
    return true;
  },
};

// Member API
export const memberApi = {
  async getMembers(status?: string): Promise<Member[]> {
    let query = supabase
      .from('members')
      .select('*')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching members:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async getMemberById(id: string): Promise<Member | null> {
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .eq('id', id)
      .is('deleted_at', null)
      .maybeSingle();

    if (error) {
      console.error('Error fetching member:', error);
      return null;
    }
    return data;
  },

  async getMemberByUserId(userId: string): Promise<Member | null> {
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .eq('user_id', userId)
      .is('deleted_at', null)
      .maybeSingle();

    if (error) {
      console.error('Error fetching member by user ID:', error);
      return null;
    }
    return data;
  },

  async createMember(member: Partial<Member>): Promise<Member | null> {
    const { data, error } = await supabase
      .from('members')
      .insert(member)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error creating member:', error);
      return null;
    }
    return data;
  },

  async updateMember(id: string, updates: Partial<Member>): Promise<Member | null> {
    const { data, error } = await supabase
      .from('members')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating member:', error);
      return null;
    }
    return data;
  },

  async deleteMember(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('members')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting member:', error);
      return false;
    }
    return true;
  },

  async searchMembers(searchTerm: string): Promise<Member[]> {
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .is('deleted_at', null)
      .or(`full_name.ilike.%${searchTerm}%,member_id.ilike.%${searchTerm}%,mobile_number.ilike.%${searchTerm}%`)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error searching members:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },
};

// Transaction API
export const transactionApi = {
  async getTransactions(filters?: {
    startDate?: string;
    endDate?: string;
    memberId?: string;
    purpose?: string;
  }): Promise<Transaction[]> {
    let query = supabase
      .from('transactions')
      .select('*, member:members(*)')
      .is('deleted_at', null)
      .order('date', { ascending: false });

    if (filters?.startDate) {
      query = query.gte('date', filters.startDate);
    }
    if (filters?.endDate) {
      query = query.lte('date', filters.endDate);
    }
    if (filters?.memberId) {
      query = query.eq('member_id', filters.memberId);
    }
    if (filters?.purpose) {
      query = query.eq('purpose', filters.purpose);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching transactions:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async getTransactionById(id: string): Promise<Transaction | null> {
    const { data, error } = await supabase
      .from('transactions')
      .select('*, member:members(*)')
      .eq('id', id)
      .is('deleted_at', null)
      .maybeSingle();

    if (error) {
      console.error('Error fetching transaction:', error);
      return null;
    }
    return data;
  },

  async createTransaction(transaction: Partial<Transaction>): Promise<Transaction | null> {
    const { data, error } = await supabase
      .from('transactions')
      .insert(transaction)
      .select('*, member:members(*)')
      .maybeSingle();

    if (error) {
      console.error('Error creating transaction:', error);
      return null;
    }
    return data;
  },

  async updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction | null> {
    const { data, error } = await supabase
      .from('transactions')
      .update(updates)
      .eq('id', id)
      .select('*, member:members(*)')
      .maybeSingle();

    if (error) {
      console.error('Error updating transaction:', error);
      return null;
    }
    return data;
  },

  async getTotalDonations(startDate?: string, endDate?: string): Promise<number> {
    let query = supabase
      .from('transactions')
      .select('amount')
      .is('deleted_at', null);

    if (startDate) {
      query = query.gte('date', startDate);
    }
    if (endDate) {
      query = query.lte('date', endDate);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error calculating total donations:', error);
      return 0;
    }

    return (data || []).reduce((sum, t) => sum + Number(t.amount), 0);
  },
};

// Kids Makhtab API
export const kidsMakhtabApi = {
  async getStudents(status?: string): Promise<KidsMakhtabStudent[]> {
    let query = supabase
      .from('kids_makhtab_students')
      .select('*, teacher:profiles(*)')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching kids students:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async getStudentById(id: string): Promise<KidsMakhtabStudent | null> {
    const { data, error } = await supabase
      .from('kids_makhtab_students')
      .select('*, teacher:profiles(*)')
      .eq('id', id)
      .is('deleted_at', null)
      .maybeSingle();

    if (error) {
      console.error('Error fetching kids student:', error);
      return null;
    }
    return data;
  },

  async createStudent(student: Partial<KidsMakhtabStudent>): Promise<KidsMakhtabStudent | null> {
    const { data, error } = await supabase
      .from('kids_makhtab_students')
      .insert(student)
      .select('*, teacher:profiles(*)')
      .maybeSingle();

    if (error) {
      console.error('Error creating kids student:', error);
      return null;
    }
    return data;
  },

  async updateStudent(id: string, updates: Partial<KidsMakhtabStudent>): Promise<KidsMakhtabStudent | null> {
    const { data, error } = await supabase
      .from('kids_makhtab_students')
      .update(updates)
      .eq('id', id)
      .select('*, teacher:profiles(*)')
      .maybeSingle();

    if (error) {
      console.error('Error updating kids student:', error);
      return null;
    }
    return data;
  },

  async deleteStudent(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('kids_makhtab_students')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting kids student:', error);
      return false;
    }
    return true;
  },

  async getAttendance(studentId?: string, date?: string): Promise<KidsMakhtabAttendance[]> {
    let query = supabase
      .from('kids_makhtab_attendance')
      .select('*, student:kids_makhtab_students(*)')
      .order('date', { ascending: false });

    if (studentId) {
      query = query.eq('student_id', studentId);
    }
    if (date) {
      query = query.eq('date', date);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching kids attendance:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async markAttendance(attendance: Partial<KidsMakhtabAttendance>): Promise<KidsMakhtabAttendance | null> {
    const { data, error } = await supabase
      .from('kids_makhtab_attendance')
      .upsert(attendance, { onConflict: 'student_id,date' })
      .select('*, student:kids_makhtab_students(*)')
      .maybeSingle();

    if (error) {
      console.error('Error marking kids attendance:', error);
      return null;
    }
    return data;
  },

  async getFees(studentId?: string): Promise<KidsMakhtabFee[]> {
    let query = supabase
      .from('kids_makhtab_fees')
      .select('*, student:kids_makhtab_students(*)')
      .order('month', { ascending: false });

    if (studentId) {
      query = query.eq('student_id', studentId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching kids fees:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async recordFee(fee: Partial<KidsMakhtabFee>): Promise<KidsMakhtabFee | null> {
    const { data, error } = await supabase
      .from('kids_makhtab_fees')
      .insert(fee)
      .select('*, student:kids_makhtab_students(*)')
      .maybeSingle();

    if (error) {
      console.error('Error recording kids fee:', error);
      return null;
    }
    return data;
  },

  async updateFee(id: string, updates: Partial<KidsMakhtabFee>): Promise<KidsMakhtabFee | null> {
    const { data, error } = await supabase
      .from('kids_makhtab_fees')
      .update(updates)
      .eq('id', id)
      .select('*, student:kids_makhtab_students(*)')
      .maybeSingle();

    if (error) {
      console.error('Error updating kids fee:', error);
      return null;
    }
    return data;
  },
};

// Women Makhtab API
export const womenMakhtabApi = {
  async getStudents(status?: string): Promise<WomenMakhtabStudent[]> {
    let query = supabase
      .from('women_makhtab_students')
      .select('*, ustadah:profiles(*)')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching women students:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async getStudentById(id: string): Promise<WomenMakhtabStudent | null> {
    const { data, error } = await supabase
      .from('women_makhtab_students')
      .select('*, ustadah:profiles(*)')
      .eq('id', id)
      .is('deleted_at', null)
      .maybeSingle();

    if (error) {
      console.error('Error fetching women student:', error);
      return null;
    }
    return data;
  },

  async createStudent(student: Partial<WomenMakhtabStudent>): Promise<WomenMakhtabStudent | null> {
    const { data, error } = await supabase
      .from('women_makhtab_students')
      .insert(student)
      .select('*, ustadah:profiles(*)')
      .maybeSingle();

    if (error) {
      console.error('Error creating women student:', error);
      return null;
    }
    return data;
  },

  async updateStudent(id: string, updates: Partial<WomenMakhtabStudent>): Promise<WomenMakhtabStudent | null> {
    const { data, error } = await supabase
      .from('women_makhtab_students')
      .update(updates)
      .eq('id', id)
      .select('*, ustadah:profiles(*)')
      .maybeSingle();

    if (error) {
      console.error('Error updating women student:', error);
      return null;
    }
    return data;
  },

  async deleteStudent(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('women_makhtab_students')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting women student:', error);
      return false;
    }
    return true;
  },

  async getAttendance(studentId?: string, date?: string): Promise<WomenMakhtabAttendance[]> {
    let query = supabase
      .from('women_makhtab_attendance')
      .select('*, student:women_makhtab_students(*)')
      .order('date', { ascending: false });

    if (studentId) {
      query = query.eq('student_id', studentId);
    }
    if (date) {
      query = query.eq('date', date);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching women attendance:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async markAttendance(attendance: Partial<WomenMakhtabAttendance>): Promise<WomenMakhtabAttendance | null> {
    const { data, error } = await supabase
      .from('women_makhtab_attendance')
      .upsert(attendance, { onConflict: 'student_id,date' })
      .select('*, student:women_makhtab_students(*)')
      .maybeSingle();

    if (error) {
      console.error('Error marking women attendance:', error);
      return null;
    }
    return data;
  },
};

// Activity API
export const activityApi = {
  async getActivities(): Promise<Activity[]> {
    const { data, error } = await supabase
      .from('activities')
      .select('*')
      .is('deleted_at', null)
      .order('date', { ascending: false });

    if (error) {
      console.error('Error fetching activities:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async getActivityById(id: string): Promise<Activity | null> {
    const { data, error } = await supabase
      .from('activities')
      .select('*')
      .eq('id', id)
      .is('deleted_at', null)
      .maybeSingle();

    if (error) {
      console.error('Error fetching activity:', error);
      return null;
    }
    return data;
  },

  async createActivity(activity: Partial<Activity>): Promise<Activity | null> {
    const { data, error } = await supabase
      .from('activities')
      .insert(activity)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error creating activity:', error);
      return null;
    }
    return data;
  },

  async updateActivity(id: string, updates: Partial<Activity>): Promise<Activity | null> {
    const { data, error } = await supabase
      .from('activities')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating activity:', error);
      return null;
    }
    return data;
  },

  async deleteActivity(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('activities')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting activity:', error);
      return false;
    }
    return true;
  },
};

// Book API
export const bookApi = {
  async getBooks(): Promise<Book[]> {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching books:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async getBookById(id: string): Promise<Book | null> {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .eq('id', id)
      .is('deleted_at', null)
      .maybeSingle();

    if (error) {
      console.error('Error fetching book:', error);
      return null;
    }
    return data;
  },

  async createBook(book: Partial<Book>): Promise<Book | null> {
    const { data, error } = await supabase
      .from('books')
      .insert(book)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error creating book:', error);
      return null;
    }
    return data;
  },

  async updateBook(id: string, updates: Partial<Book>): Promise<Book | null> {
    const { data, error } = await supabase
      .from('books')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating book:', error);
      return null;
    }
    return data;
  },

  async deleteBook(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('books')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting book:', error);
      return false;
    }
    return true;
  },

  async getBookIssues(bookId?: string, status?: string): Promise<BookIssue[]> {
    let query = supabase
      .from('book_issues')
      .select('*, book:books(*)')
      .order('issue_date', { ascending: false });

    if (bookId) {
      query = query.eq('book_id', bookId);
    }
    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching book issues:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async issueBook(issue: Partial<BookIssue>): Promise<BookIssue | null> {
    const { data, error } = await supabase
      .from('book_issues')
      .insert(issue)
      .select('*, book:books(*)')
      .maybeSingle();

    if (error) {
      console.error('Error issuing book:', error);
      return null;
    }

    // Update available quantity
    if (data?.book_id) {
      await supabase.rpc('decrement_book_quantity', { book_id: data.book_id });
    }

    return data;
  },

  async returnBook(issueId: string, returnDate: string): Promise<BookIssue | null> {
    const { data, error } = await supabase
      .from('book_issues')
      .update({ returned_date: returnDate, status: 'returned' })
      .eq('id', issueId)
      .select('*, book:books(*)')
      .maybeSingle();

    if (error) {
      console.error('Error returning book:', error);
      return null;
    }

    // Update available quantity
    if (data?.book_id) {
      await supabase.rpc('increment_book_quantity', { book_id: data.book_id });
    }

    return data;
  },
};

// Asset API
export const assetApi = {
  async getAssets(): Promise<Asset[]> {
    const { data, error } = await supabase
      .from('assets')
      .select('*')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching assets:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async getAssetById(id: string): Promise<Asset | null> {
    const { data, error } = await supabase
      .from('assets')
      .select('*')
      .eq('id', id)
      .is('deleted_at', null)
      .maybeSingle();

    if (error) {
      console.error('Error fetching asset:', error);
      return null;
    }
    return data;
  },

  async createAsset(asset: Partial<Asset>): Promise<Asset | null> {
    const { data, error } = await supabase
      .from('assets')
      .insert(asset)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error creating asset:', error);
      return null;
    }
    return data;
  },

  async updateAsset(id: string, updates: Partial<Asset>): Promise<Asset | null> {
    const { data, error } = await supabase
      .from('assets')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating asset:', error);
      return null;
    }
    return data;
  },

  async deleteAsset(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('assets')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error deleting asset:', error);
      return false;
    }
    return true;
  },

  async getAssetIssues(assetId?: string): Promise<AssetIssue[]> {
    let query = supabase
      .from('asset_issues')
      .select('*, asset:assets(*)')
      .order('issue_date', { ascending: false });

    if (assetId) {
      query = query.eq('asset_id', assetId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching asset issues:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  async issueAsset(issue: Partial<AssetIssue>): Promise<AssetIssue | null> {
    const { data, error } = await supabase
      .from('asset_issues')
      .insert(issue)
      .select('*, asset:assets(*)')
      .maybeSingle();

    if (error) {
      console.error('Error issuing asset:', error);
      return null;
    }

    // Update available quantity
    if (data?.asset_id && data?.quantity_issued) {
      const asset = await assetApi.getAssetById(data.asset_id);
      if (asset) {
        await assetApi.updateAsset(data.asset_id, {
          available_quantity: asset.available_quantity - data.quantity_issued,
        });
      }
    }

    return data;
  },

  async returnAsset(issueId: string, returnData: {
    return_date: string;
    quantity_returned: number;
    quantity_damaged?: number;
    quantity_missing?: number;
  }): Promise<AssetIssue | null> {
    const { data, error } = await supabase
      .from('asset_issues')
      .update(returnData)
      .eq('id', issueId)
      .select('*, asset:assets(*)')
      .maybeSingle();

    if (error) {
      console.error('Error returning asset:', error);
      return null;
    }

    // Update available quantity
    if (data?.asset_id && returnData.quantity_returned) {
      const asset = await assetApi.getAssetById(data.asset_id);
      if (asset) {
        await assetApi.updateAsset(data.asset_id, {
          available_quantity: asset.available_quantity + returnData.quantity_returned,
        });
      }
    }

    return data;
  },
};

// Audit Log API
export const auditLogApi = {
  async getAuditLogs(filters?: {
    tableName?: string;
    recordId?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<AuditLog[]> {
    let query = supabase
      .from('audit_logs')
      .select('*, user:profiles(*)')
      .order('changed_at', { ascending: false });

    if (filters?.tableName) {
      query = query.eq('table_name', filters.tableName);
    }
    if (filters?.recordId) {
      query = query.eq('record_id', filters.recordId);
    }
    if (filters?.startDate) {
      query = query.gte('changed_at', filters.startDate);
    }
    if (filters?.endDate) {
      query = query.lte('changed_at', filters.endDate);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching audit logs:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },
};

// Dashboard API
export const dashboardApi = {
  async getStats(): Promise<DashboardStats> {
    const [
      members,
      activeMembers,
      kidsStudents,
      womenStudents,
      booksIssued,
      assetsInUse,
    ] = await Promise.all([
      memberApi.getMembers(),
      memberApi.getMembers('active'),
      kidsMakhtabApi.getStudents('active'),
      womenMakhtabApi.getStudents('active'),
      bookApi.getBookIssues(undefined, 'issued'),
      assetApi.getAssetIssues(),
    ]);

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const startOfYear = new Date(now.getFullYear(), 0, 1).toISOString().split('T')[0];

    const [totalDonationsThisMonth, totalDonationsThisYear] = await Promise.all([
      transactionApi.getTotalDonations(startOfMonth),
      transactionApi.getTotalDonations(startOfYear),
    ]);

    return {
      totalMembers: members.length,
      activeMembers: activeMembers.length,
      totalDonationsThisMonth,
      totalDonationsThisYear,
      kidsStudents: kidsStudents.length,
      womenStudents: womenStudents.length,
      booksIssued: booksIssued.length,
      assetsInUse: assetsInUse.filter(a => !a.return_date).length,
    };
  },
};
