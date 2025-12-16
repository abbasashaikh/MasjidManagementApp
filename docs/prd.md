# Masjid Management System Requirements Document

## 1. System Overview

### 1.1 System Name
Masjid Management System

### 1.2 System Description
A comprehensive web-based management system designed for small to medium-sized Masjids (up to 500 members). The system manages members, financial transactions, educational programs (Kids & Women Makhtab), activities, library resources, and physical assets. Built with simplicity, transparency, and audit-readiness in mind for non-technical users.

### 1.3 Deployment Requirements
- Hosting Platform: Hostinger shared hosting\n- Easy deployment: Copy code and update database credentials
- Technology Stack: PHP/HTML, CSS, JavaScript
- Database: SQLite or MySQL
- Mobile-responsive design

## 2. User Roles & Access Control\n
### 2.1 Role Definitions
1. **Super Admin (Masjid Committee Head)**
   - Full system access
   - User role management
   - System configuration\n   - Data lock/unlock capabilities

2. **Admin / Office Staff**
   - Member management
   - Financial transactions
   - Activity management
   - Report generation
\n3. **Teacher (Ustad / Ustadah)**\n   - Makhtab student management
   - Attendance tracking
   - Student reports
\n4. **Member**
   - Personal profile view
   - Add donations with payment screenshot
   - View transaction history
   - Download e-receipts

5. **Auditor / Viewer**
   - Read-only access
   - View all reports
   - Access audit logs

### 2.2 Permission Features
- Role-based access control (RBAC)
- Configurable permissions per role
- All actions logged with user and timestamp
- Admin can update user roles and fields

## 3. Member Management Module

### 3.1 Member Information Fields
- Member ID (auto-generated)
- Full Name
- Guardian / Father Name
- Gender
- Date of Birth
- Mobile Number\n- Address
- Membership Type
- Family Group (optional)
- Status (Active / Inactive)
\n### 3.2 Member Functions
- Add new member
- Edit member information
- Search members
- Export member list
- View member-wise history (donations, borrowings, activities)
- Member login capability

## 4. Financial & Transaction Management

### 4.1 Donation Types
- Monthly Chanda
- Yearly Chanda
- Zakat
- Sadaqah
- Ramadan Donation
- Special / Building Fund
- Emergency Fund\n
### 4.2 Transaction Fields
- Transaction ID (auto-generated)
- Date\n- Member / Anonymous
- Amount
- Purpose (donation type)
- Payment Mode (Cash / Online)
- Payment Screenshot / Reference Number (optional)
- Entered By\n- Remarks

### 4.3 Financial Features
- Record donations and transactions
- Daily / Monthly / Yearly totals
- E-receipt generation for each transaction
- Member can add donation with payment screenshot
- Member can view transaction history
- Member can download e-receipts
- Edit history with audit trail
- Export financial reports

## 5. Kids Makhtab Management

### 5.1 Student Information
- Student Name
- Age
- Parent Name & Mobile
- Class / Level
- Teacher Assigned
- Monthly Fee (if applicable)
\n### 5.2 Makhtab Features
- Student enrollment
- Attendance tracking
- Fee tracking and payment records
- Student progress reports
- Teacher-wise reports
\n## 6. Women Makhtab Management

### 6.1 Student Information\n- Student Name
- Age Group
- Batch / Timing
- Ustadah Name
- Attendance records
- Fees / Donations (optional)

### 6.2 Reports
- Batch-wise attendance
- Monthly summary reports
- Student progress tracking
\n## 7. Other Masjid Activities Module

### 7.1 Activity Types
- Islamic classes
- Nikah records\n- Janazah records\n- Iftar programs
- Charity drives
- Community events

### 7.2 Activity Information
- Activity Name
- Date
- Description
- Participants
- Expenses\n- Donations received
- Remarks

## 8. Books / Library Records Module

### 8.1 Book Information Fields
- Book ID (auto-generated)
- Book Title
- Author
- Category (Quran, Hadees, Makhtab, General)\n- Language
- Total Quantity
- Available Quantity
- Shelf / Location\n- Condition (Good / Damaged)
\n### 8.2 Borrow / Issue Tracking
- Issued To (Member / Student / Teacher)
- Issue Date
- Expected Return Date
- Returned Date
- Status (Issued / Returned / Lost)

### 8.3 Library Features
- Book issue and return management
- Overdue tracking\n- Lost / damaged record keeping
- Book stock reports
- Member-wise borrowing history\n- Book inventory management

## 9. Bartan / Utensils & Asset Records Module

### 9.1 Asset Types
- Plates
- Glasses
- Buckets
- Cooking pots\n- Gas stove
- Gas cylinders
- Chairs\n- Mats
- Tents
- Other utensils / equipment

### 9.2 Asset Information Fields
- Asset ID (auto-generated)
- Asset Name
- Category (Utensil / Kitchen / Event / Utility)
- Quantity
- Storage Location
- Condition (Good / Repair / Damaged)\n- Purchase Date
- Purchase Cost (optional)
\n### 9.3 Usage / Issue Tracking
- Issued For (Event / Person / Group)\n- Issue Date
- Return Date
- Quantity Issued
- Quantity Returned\n- Damaged / Missing Quantity
- Remarks
\n### 9.4 Asset Management Features
- Stock register
- Issue and return log
- Damage / loss tracking
- Maintenance notes
- Asset audit reports

## 10. Dashboard & Reports

### 10.1 Dashboard Metrics
- Total members count
- Monthly collections summary
- Makhtab students count
- Books issued count
- Assets in use\n- Recent activities

### 10.2 Report Types
- Financial summary reports
- Donation type-wise breakdown
- Member contribution reports
- Book inventory and issue history
- Bartan / asset stock and usage reports
- Audit logs
- Makhtab attendance and fee reports
- Activity-wise expense reports

### 10.3 Export Options
- PDF format
- Excel format
\n## 11. Audit & Transparency Features

### 11.1 Data Integrity
- No hard delete (soft delete only)
- Full edit logs with user and timestamp
- Version history for critical data

### 11.2 Audit Controls
- Read-only auditor access role
- Monthly data lock option\n- Complete audit trail for all transactions
- Change history tracking

## 12. Technical Requirements

### 12.1 Technology Stack
- Frontend: PHP + HTML + CSS + JavaScript
- Backend: PHP
- Database: SQLite or MySQL
- Hosting: Hostinger shared hosting compatible

### 12.2 Non-Functional Requirements
- Simple and intuitive user interface
- Mobile responsive design\n- Fast performance for up to 500 users
- Backup and restore functionality
- Secure authentication and authorization
- Data encryption for sensitive information

### 12.3 Deployment Requirements
- Complete application code with thorough testing
- Easy deployment: copy code to Hostinger
- Simple database credential configuration
- Ready to use after DB setup
- Admin usage guide included

## 13. System Design Style

- Clean and professional interface with Islamic aesthetic elements
- Primary color scheme: Deep green (#2C5F2D) and gold accents (#D4AF37) reflecting traditional Islamic design
- Card-based layout for organized information display
- Soft shadows and subtle rounded corners (4px radius) for modern feel
- Clear typography hierarchy with readable fonts
- Responsive grid layout adapting to mobile and desktop screens
- Intuitive navigation with icon-based menu system
- Consistent spacing and alignment throughout the application