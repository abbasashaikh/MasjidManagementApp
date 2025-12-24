# Masjid Management System

A comprehensive web-based management system designed for small to medium-sized Masjids (up to 500 members). Built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### ✅ Implemented Core Features

1. **Authentication & Authorization**
   - Username/password authentication
   - Role-based access control (Super Admin, Admin, Teacher, Member, Auditor)
   - Secure login/logout functionality
   - First user automatically becomes Super Admin

2. **Dashboard**
   - Real-time statistics overview
   - Total members count
   - Monthly and yearly donation totals
   - Makhtab students count
   - Books and assets tracking
   - Quick action buttons

3. **Member Management** (Full CRUD)
   - Add, edit, and delete members
   - Member search and filtering
   - Member profiles with detailed information
   - Membership types (Regular, Family, Student, Senior)
   - Status tracking (Active/Inactive)
   - Auto-generated member IDs

4. **User Profile**
   - View and edit personal information
   - View member details if linked
   - View donation history

5. **Admin Panel**
   - User role management
   - Change user roles (Super Admin, Admin, Teacher, Member, Auditor)
   - Audit logs viewer
   - System statistics

6. **Design System**
   - Islamic aesthetic with deep green (#2C5F2D) and gold (#D4AF37) colors
   - Responsive design (desktop-first with mobile adaptation)
   - Clean and professional interface
   - Sidebar navigation
   - Card-based layouts

### 🚧 Placeholder Modules (Ready for Implementation)

The following modules have placeholder pages and complete database schemas:

- **Financial & Transaction Management**
  - Donation tracking (Monthly Chanda, Yearly Chanda, Zakat, Sadaqah, etc.)
  - E-receipt generation
  - Financial reports

- **Kids Makhtab Management**
  - Student enrollment
  - Attendance tracking
  - Fee management

- **Women Makhtab Management**
  - Student enrollment
  - Attendance tracking

- **Activities Management**
  - Activity tracking (Nikah, Janazah, Iftar, Events)
  - Expense and donation tracking

- **Library Management**
  - Book inventory
  - Book issue/return tracking
  - Borrowing history

- **Assets Management**
  - Asset inventory (Utensils, Kitchen equipment, Event items)
  - Asset issue/return tracking
  - Damage/loss tracking

- **Reports & Exports**
  - Comprehensive reporting
  - PDF/Excel export functionality

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Build Tool**: Vite
- **Routing**: React Router v6

## Database Schema

The system includes comprehensive database tables:

- `profiles` - User accounts with roles
- `members` - Masjid members
- `transactions` - Financial transactions
- `kids_makhtab_students` - Kids Makhtab students
- `kids_makhtab_attendance` - Attendance records
- `kids_makhtab_fees` - Fee tracking
- `women_makhtab_students` - Women Makhtab students
- `women_makhtab_attendance` - Attendance records
- `activities` - Masjid activities
- `books` - Library books
- `book_issues` - Book borrowing records
- `assets` - Physical assets
- `asset_issues` - Asset usage records
- `audit_logs` - System audit trail

All tables include:
- Soft delete functionality (deleted_at)
- Automatic timestamps (created_at, updated_at)
- Row Level Security (RLS) policies
- Auto-generated IDs

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Supabase account (already configured)

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Environment variables are already configured in `.env`

3. Start the development server:
```bash
pnpm dev
```

4. Build for production:
```bash
pnpm build
```

### First Time Setup

1. Open the application in your browser
2. Click "Sign Up" to create the first account
3. The first user will automatically be assigned as **Super Admin**
4. After logging in, you can:
   - Add members from the Members page
   - Manage user roles from the Admin panel
   - View dashboard statistics

### User Roles

- **Super Admin**: Full system access, can manage all users and data
- **Admin**: Can manage members, transactions, activities, library, and assets
- **Teacher**: Can manage Makhtab students and attendance
- **Member**: Can view their own profile and donation history
- **Auditor**: Read-only access to all data and audit logs

## Project Structure

```
src/
├── components/
│   ├── layouts/        # MainLayout with sidebar
│   ├── ui/            # shadcn/ui components
│   └── common/        # RouteGuard
├── contexts/          # AuthContext
├── db/
│   ├── supabase.ts    # Supabase client
│   └── api.ts         # API functions
├── hooks/             # Custom hooks
├── pages/             # Page components
├── types/             # TypeScript types
└── lib/               # Utilities

```

## API Functions

All database operations are encapsulated in `src/db/api.ts`:

- `profileApi` - User profile operations
- `memberApi` - Member CRUD operations
- `transactionApi` - Financial transactions
- `kidsMakhtabApi` - Kids Makhtab management
- `womenMakhtabApi` - Women Makhtab management
- `activityApi` - Activities management
- `bookApi` - Library management
- `assetApi` - Assets management
- `auditLogApi` - Audit log queries
- `dashboardApi` - Dashboard statistics

## Security Features

- Row Level Security (RLS) enabled on all tables
- Role-based access control
- Secure authentication with Supabase Auth
- Audit logging for all changes
- Soft delete to preserve data integrity

## Design Guidelines

- **Colors**: Deep green (#2C5F2D) primary, Gold (#D4AF37) accents
- **Layout**: Desktop-first with mobile responsive design
- **Components**: Consistent use of shadcn/ui components
- **Typography**: Clear hierarchy with gradient text for headings
- **Spacing**: Generous padding and margins for readability

## Development Notes

### Adding New Features

1. Create database tables/columns via Supabase migrations
2. Update TypeScript types in `src/types/types.ts`
3. Add API functions in `src/db/api.ts`
4. Create page components in `src/pages/`
5. Add routes in `src/routes.tsx`
6. Update navigation in `src/components/layouts/MainLayout.tsx`

### Testing

Run lint check:
```bash
npm run lint
```

## Support

For issues or questions about the system:
1. Check the database schema in Supabase dashboard
2. Review RLS policies for permission issues
3. Check browser console for error messages
4. Verify user roles in Admin panel

## License

© 2025 Masjid Management System

---

**Note**: This is a foundational implementation with core features. The placeholder modules have complete database schemas and API functions ready for frontend implementation.
