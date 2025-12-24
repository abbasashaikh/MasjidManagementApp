# Masjid Management System - User Guide

## Overview

A comprehensive web-based management system designed for small to medium-sized Masjids (up to 500 members). The system manages members, financial transactions, educational programs (Kids & Women Makhtab), activities, library resources, and physical assets.

## Features Implemented

### ✅ Core Modules (Fully Functional)

1. **Authentication & Authorization**
   - Username/password login
   - Role-based access control (Super Admin, Admin, Teacher, Member, Auditor)
   - First registered user automatically becomes Super Admin
   - Secure session management

2. **Dashboard**
   - Real-time statistics
   - Member count
   - Monthly collections
   - Student counts
   - Quick action buttons
   - Recent activity overview

3. **Member Management**
   - Add, edit, delete members
   - Search and filter members
   - Member profiles with complete information
   - Family grouping
   - Status tracking (Active/Inactive)
   - Member history view

4. **Financial Management (Transactions)**
   - Record donations and transactions
   - Multiple donation types (Monthly Chanda, Yearly Chanda, Zakat, Sadaqah, Ramadan, Building Fund, Emergency Fund)
   - Payment modes (Cash, Online, Check, Bank Transfer)
   - Anonymous donations support
   - Transaction search and filtering
   - Monthly/yearly financial summaries
   - Payment reference tracking

5. **Kids Makhtab Management**
   - Student enrollment and management
   - Attendance tracking with date selection
   - Class/level assignment
   - Teacher assignment
   - Monthly fee tracking
   - Parent contact information
   - Student status management

6. **Women Makhtab Management**
   - Student enrollment
   - Batch and timing management
   - Ustadah assignment
   - Attendance tracking
   - Age group categorization

7. **Activities Management**
   - Record masjid activities and events
   - Activity types (Islamic Class, Nikah, Janazah, Iftar, Charity Drive, Community Event)
   - Participant tracking
   - Expense and donation tracking
   - Activity search and filtering

8. **Library Management**
   - Book inventory management
   - Categories (Quran, Hadith, Fiqh, Seerah, General)
   - Quantity tracking (Total and Available)
   - Shelf location management
   - Book condition tracking
   - Author and language information

9. **Admin Panel**
   - User role management
   - Audit logs viewer
   - System configuration
   - User account management

10. **Profile Management**
    - View and edit user profile
    - Change password
    - Update contact information

### 🚧 Placeholder Modules (Basic UI Ready)

- **Assets Management** - Basic page structure ready for future implementation
- **Reports** - Basic page structure ready for future implementation

## Getting Started

### First Time Setup

1. **Access the Application**
   - Open your browser and navigate to the application URL
   - You'll see the login page

2. **Create First Account (Super Admin)**
   - Click on "Sign Up" or "Create Account"
   - Enter your details:
     - Username (letters, numbers, underscores only)
     - Full Name
     - Password (minimum 6 characters)
   - The first registered user automatically becomes Super Admin

3. **Login**
   - Enter your username and password
   - Click "Login"

### User Roles and Permissions

1. **Super Admin**
   - Full system access
   - Can manage user roles
   - Can access all modules
   - Can view audit logs

2. **Admin / Office Staff**
   - Member management
   - Financial transactions
   - Activity management
   - Report generation

3. **Teacher (Ustad / Ustadah)**
   - Makhtab student management
   - Attendance tracking
   - Student reports

4. **Member**
   - Personal profile view
   - View transaction history
   - Limited read-only access

5. **Auditor / Viewer**
   - Read-only access
   - View all reports
   - Access audit logs

## Module Usage Guide

### Managing Members

1. **Add New Member**
   - Navigate to "Members" from sidebar
   - Click "Add Member" button
   - Fill in member information:
     - Full Name (required)
     - Guardian/Father Name
     - Gender
     - Date of Birth
     - Mobile Number
     - Address
     - Membership Type
     - Status
   - Click "Add Member" to save

2. **Edit Member**
   - Find the member in the list
   - Click the edit icon (pencil)
   - Update information
   - Click "Update Member"

3. **Search Members**
   - Use the search box to find members by name or ID
   - Results update in real-time

### Recording Transactions

1. **Add Transaction**
   - Navigate to "Transactions"
   - Click "Add Transaction"
   - Fill in details:
     - Date
     - Member (or select Anonymous)
     - Amount
     - Purpose (donation type)
     - Payment Mode
     - Payment Reference (optional)
     - Remarks (optional)
   - Click "Add Transaction"

2. **View Financial Summary**
   - Dashboard shows monthly collections
   - Transactions page shows total amounts
   - Filter by purpose to see specific donation types

### Managing Kids Makhtab

1. **Add Student**
   - Navigate to "Kids Makhtab"
   - Click "Add Student"
   - Enter student information:
     - Student Name
     - Age
     - Parent Name and Mobile
     - Class/Level
     - Teacher Assigned
     - Monthly Fee
   - Click "Add Student"

2. **Mark Attendance**
   - Go to "Mark Attendance" tab
   - Select date
   - Check "Present" for each attending student
   - Click "Save Attendance"

### Managing Women Makhtab

1. **Add Student**
   - Navigate to "Women Makhtab"
   - Click "Add Student"
   - Enter details:
     - Student Name
     - Age Group
     - Batch/Timing
     - Ustadah Name
   - Click "Add Student"

2. **Mark Attendance**
   - Similar to Kids Makhtab
   - Select date and mark present students

### Recording Activities

1. **Add Activity**
   - Navigate to "Activities"
   - Click "Add Activity"
   - Fill in:
     - Activity Name
     - Activity Type
     - Date
     - Description
     - Participants
     - Expenses
     - Donations Received
     - Remarks
   - Click "Add Activity"

### Managing Library Books

1. **Add Book**
   - Navigate to "Library"
   - Click "Add Book"
   - Enter book details:
     - Title
     - Author
     - Category
     - Language
     - Total Quantity
     - Available Quantity
     - Shelf Location
     - Condition
   - Click "Add Book"

2. **Update Book Quantity**
   - Edit the book
   - Update available quantity when books are issued/returned

### Admin Functions

1. **Manage User Roles**
   - Navigate to "Admin" (Super Admin only)
   - Go to "User Management" tab
   - Find user in list
   - Click "Change Role"
   - Select new role
   - Confirm change

2. **View Audit Logs**
   - Navigate to "Admin"
   - Go to "Audit Logs" tab
   - View all system actions with timestamps
   - Filter by date or user

## Design and Theme

- **Color Scheme**: Islamic aesthetic with deep green (#2C5F2D) and gold (#D4AF37)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Desktop-First**: Optimized for desktop use with mobile adaptation
- **Clean Interface**: Card-based layout with clear typography

## Technical Information

### Technology Stack
- **Frontend**: React + TypeScript
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Backend**: Supabase
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth

### Database Features
- Row Level Security (RLS) for data protection
- Soft deletes (data is never permanently deleted)
- Audit logging for all actions
- Automatic timestamps

### Security Features
- Role-based access control
- Secure authentication
- Password hashing
- Session management
- Audit trail for all actions

## Tips and Best Practices

1. **Regular Backups**
   - Supabase automatically backs up your data
   - Consider exporting important data periodically

2. **User Management**
   - Assign appropriate roles to users
   - Review user access regularly
   - Use Auditor role for transparency

3. **Data Entry**
   - Enter data consistently
   - Use proper capitalization
   - Fill in optional fields when possible for better records

4. **Attendance**
   - Mark attendance daily for accurate records
   - Review attendance reports regularly

5. **Financial Records**
   - Record all transactions promptly
   - Use payment references for online transactions
   - Review monthly summaries

## Troubleshooting

### Cannot Login
- Check username and password
- Ensure caps lock is off
- Contact Super Admin if account is locked

### Page Not Loading
- Refresh the browser (Ctrl+R or Cmd+R)
- Clear browser cache
- Check internet connection

### Data Not Saving
- Check internet connection
- Ensure all required fields are filled
- Check browser console for errors

### Permission Denied
- Contact Super Admin to verify your role
- Ensure you're logged in
- Some features require specific roles

## Support and Maintenance

### Regular Maintenance Tasks
1. Review audit logs monthly
2. Update member information
3. Archive old transactions
4. Review user roles and permissions
5. Check data accuracy

### Getting Help
- Check this user guide first
- Review the TROUBLESHOOTING.md file
- Contact your system administrator
- Check Supabase dashboard for database issues

## Future Enhancements

Planned features for future releases:
- E-receipt generation and download
- PDF/Excel export for reports
- Advanced reporting and analytics
- Asset issue/return tracking
- Book borrowing system
- SMS notifications
- Email notifications
- Mobile app

## Conclusion

This Masjid Management System provides a comprehensive solution for managing all aspects of masjid operations. The system is designed to be simple, transparent, and audit-ready for non-technical users while providing powerful features for efficient management.

For technical documentation, see IMPLEMENTATION_GUIDE.md
For troubleshooting, see TROUBLESHOOTING.md
