# Masjid Management System Requirements Document\n
## 1. System Overview

### 1.1 System Name
Masjid Management System
\n### 1.2 System Description
A comprehensive web-based management system designed for small to medium-sized Masjids (up to 500 members). The system manages members, financial transactions, educational programs (Kids & Women Makhtab), activities, library resources, and physical assets. Built with simplicity, transparency, and audit-readiness in mind for non-technical users.

### 1.3 Deployment Requirements
- Hosting Platform: Hostinger shared hosting
- Easy deployment: Copy code and update database credentials
- Technology Stack: PHP/HTML, CSS, JavaScript
- Database: SQLite or MySQL\n- Mobile-responsive design
-100% functional and fully tested application

## 2. User Roles & Access Control

### 2.1 Role Definitions
1. **Super Admin (Masjid Committee Head)**
   - Full system access
   - User role management
   - System configuration
   - Data lock/unlock capabilities\n
2. **Admin / Office Staff**
   - Member management
   - Financial transactions\n   - Activity management
   - Report generation

3. **Teacher (Ustad / Ustadah)**
   - Makhtab student management\n   - Attendance tracking
   - Student reports

4. **Member**
   - Personal profile view
   - Add donations with payment screenshot
   - View transaction history
   - Download e-receipts
\n5. **Auditor / Viewer**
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
- Member ID (auto-generated)\n- Full Name
- Guardian / Father Name
- Gender\n- Date of Birth
- Mobile Number
- Address
- Membership Type
- Family Group (optional)
- Status (Active / Inactive)

### 3.2 Member Functions
- Add new member with form validation
- Edit member information with change tracking
- Search members by name, ID, mobile number
- Filter members by status, membership type
- Export member list to Excel/PDF
- View member-wise complete history (donations, borrowings, activities)
- Member login with secure authentication
- Member profile dashboard\n- Bulk member import via CSV

## 4. Financial & Transaction Management
\n### 4.1 Donation Types
- Monthly Chanda
- Yearly Chanda
- Zakat\n- Sadaqah
- Ramadan Donation
- Special / Building Fund
- Emergency Fund

### 4.2 Transaction Fields
- Transaction ID (auto-generated)\n- Date with time
- Member / Anonymous
- Amount
- Purpose (donation type)
- Payment Mode (Cash / Online / Cheque / Bank Transfer)
- Payment Screenshot / Reference Number (optional)
- Entered By
- Remarks
- Status (Pending / Verified / Cancelled)

### 4.3 Complete Financial Features
- **Transaction Entry**
  - Add new transaction with all fields
  - Upload payment screenshot (JPG, PNG, PDF)
  - Auto-generate transaction ID
  - Email/SMS receipt to member (optional)
  \n- **Member Self-Service**
  - Member can add donation with payment proof
  - Member can view complete transaction history
  - Member can download e-receipts in PDF format
  - Member can filter transactions by date range and type
  
- **Transaction Management**
  - Edit transactions with audit trail
  - Cancel transactions with reason
  - Verify pending transactions
  - Search transactions by ID, member, date, amount
  - Filter by donation type, payment mode, status
  
- **Financial Reports**
  - Daily collection summary
  - Monthly collection summary
  - Yearly collection summary
  - Donation type-wise breakdown
  - Payment mode-wise analysis
  - Member contribution report
  - Top donors list
  - Pending transactions report
  - Export all reports to Excel/PDF
  
- **Dashboard Widgets**
  - Today's collection total
  - This month's collection total
  - This year's collection total
  - Recent transactions list
  - Pending verifications count
\n## 5. Kids Makhtab Management

### 5.1 Student Information\n- Student ID (auto-generated)
- Student Name
- Age / Date of Birth
- Gender
- Parent Name\n- Parent Mobile Number
- Parent Email (optional)
- Address
- Class / Level
- Teacher Assigned
- Monthly Fee Amount
- Enrollment Date
- Status (Active / Inactive / Graduated)

### 5.2 Complete Kids Makhtab Features
- **Student Enrollment**
  - Add new student with complete details
  - Assign to class and teacher
  - Set monthly fee structure
  - Upload student photo (optional)
  - Generate student ID card
  \n- **Attendance Management**
  - Daily attendance marking by teacher
  - Bulk attendance entry for class
  - View attendance calendar
  - Monthly attendance report per student
  - Class-wise attendance summary
  - Absent students list with parent contact
  - Attendance percentage calculation
  
- **Fee Management**\n  - Record monthly fee payments
  - Track pending fees
  - Generate fee receipts
  - Send fee reminders to parents
  - Fee defaulters report
  - Payment history per student
  - Class-wise fee collection report
  
- **Academic Progress**
  - Record student progress by teacher
  - Surah/lesson completion tracking
  - Behavior and conduct notes
  - Monthly progress reports
  - Parent feedback system
  \n- **Class Management**
  - Create and manage classes
  - Assign teachers to classes
  - Set class schedule and timings
  - Class-wise student list
  - Teacher workload report
  \n- **Reports & Analytics**
  - Student-wise complete report
  - Class-wise performance report
  - Teacher-wise student report
  - Attendance vs fee payment analysis
  - Export all reports to Excel/PDF
\n## 6. Women Makhtab Management

### 6.1 Student Information\n- Student ID (auto-generated)
- Student Name
- Age Group (Teen / Adult / Senior)
- Mobile Number
- Email (optional)
- Address
- Batch / Timing
- Ustadah Name
- Enrollment Date
- Monthly Fee (if applicable)
- Status (Active / Inactive / Completed)

### 6.2 Complete Women Makhtab Features
- **Student Enrollment**
  - Add new student with details
  - Assign to batch and Ustadah
  - Set fee structure (if applicable)
  - Record emergency contact
  \n- **Batch Management**
  - Create and manage batches
  - Set batch timings and days
  - Assign Ustadah to batch
  - Batch capacity management
  - Batch-wise student list
  
- **Attendance Tracking**
  - Daily attendance marking by Ustadah
  - Batch-wise attendance entry
  - Monthly attendance calendar
  - Student-wise attendance report
  - Batch-wise attendance summary
  - Attendance percentage tracking
  
- **Fee Management**
  - Record fee payments
  - Track pending fees
  - Generate fee receipts
  - Fee collection report
  - Payment history per student
  \n- **Progress Tracking**
  - Record lesson completion
  - Track Quran recitation progress
  - Islamic studies progress notes
  - Monthly progress reports
  - Student feedback system
  
- **Reports & Analytics**
  - Student-wise complete report
  - Batch-wise attendance report
  - Ustadah-wise student report
  - Monthly summary reports
  - Fee collection analysis
  - Export all reports to Excel/PDF

## 7. Other Masjid Activities Module
\n### 7.1 Activity Types
- Islamic classes
- Nikah records
- Janazah records
- Iftar programs
- Charity drives
- Community events\n-Eid celebrations
- Ramadan programs
- Hajj/Umrah guidance sessions
- Youth programs

### 7.2 Activity Information Fields
- Activity ID (auto-generated)
- Activity Name
- Activity Type
- Date and Time
- Venue / Location
- Description
- Organizer Name
- Expected Participants Count
- Actual Participants Count
- Participant List (optional)
- Total Expenses
- Expense Breakdown\n- Donations Received
- Donor List\n- Photos/Documents (optional)
- Status (Planned / Ongoing / Completed / Cancelled)
- Remarks

### 7.3 Complete Activity Management Features
- **Activity Planning**
  - Create new activity with all details
  - Set activity date and venue
  - Assign organizer/coordinator
  - Upload activity flyer/poster
  - Send activity announcements
  
- **Participant Management**
  - Register participants\n  - Track attendance
  - Participant feedback collection
  - Certificate generation (if applicable)
  
- **Financial Tracking**
  - Record all expenses with categories
  - Upload expense receipts
  - Track donations received for activity
  - Calculate net expense/surplus
  - Expense approval workflow
  
- **Nikah Records**
  - Groom and bride details
  - Wali information
  - Witnesses details
  - Mahr amount
  - Nikah date and location
  - Imam/Qazi name
  - Certificate generation
  
- **Janazah Records**
  - Deceased person details
  - Date and time of Janazah
  - Burial location
  - Family contact information
  - Condolence register
  \n- **Reports & Analytics**
  - Activity-wise expense report
  - Monthly activities summary
  - Participant statistics
  - Financial summary per activity
  - Year-wise activity comparison
  - Export all reports to Excel/PDF\n
## 8. Books / Library Records Module

### 8.1 Book Information Fields
- Book ID (auto-generated with barcode)
- Book Title
- Author\n- Publisher
- Publication Year
- ISBN (optional)\n- Category (Quran, Hadees, Fiqh, Seerah, Makhtab, General, Kids)\n- Sub-Category\n- Language (Arabic, English, Urdu, etc.)
- Total Quantity
- Available Quantity
- Issued Quantity
- Shelf / Location
- Condition (Excellent / Good / Fair / Damaged)
- Purchase Date
- Purchase Price
- Donor Name (if donated)
- Book Cover Image (optional)
- Description
\n### 8.2 Borrow / Issue Tracking Fields
- Issue ID (auto-generated)
- Book ID and Title
- Issued To (Member / Student / Teacher)
- Borrower Name
- Borrower Contact
- Issue Date
- Expected Return Date
- Actual Return Date
- Extended Date (if applicable)
- Status (Issued / Returned / Overdue / Lost / Damaged)
- Late Fee (if applicable)
- Issued By (Staff name)
- Return Received By\n- Condition on Return
- Remarks

### 8.3 Complete Library Management Features
- **Book Catalog Management**
  - Add new books with complete details
  - Edit book information
  - Upload book cover image
  - Generate book barcode
  - Bulk book import via CSV
  - Mark books as lost/damaged
  - Book donation records
  - Search books by title, author, ISBN, category
  - Filter by language, category, availability
  
- **Book Issue & Return**
  - Issue book to member/student/teacher
  - Scan barcode for quick issue
  - Set return due date (default 14 days)
  - Send issue confirmation\n  - Record book return\n  - Check book condition on return
  - Calculate late fees automatically
  - Extend return date with approval
  - Reserve books for members
  
- **Overdue Management**
  - Auto-calculate overdue days
  - Overdue books list
  - Send overdue reminders via SMS/Email
  - Late fee calculation and collection
  - Overdue report by member\n  \n- **Lost & Damaged Tracking**
  - Mark book as lost with details
  - Record damaged books
  - Charge replacement cost
  - Lost book recovery tracking
  - Damage assessment notes
  
- **Member Borrowing**
  - Member-wise borrowing history
  - Current books issued to member
  - Borrowing limit per member (default 3books)
  - Member reading statistics
  - Most borrowed books by member
  
- **Library Reports**
  - Complete book inventory report
  - Category-wise book count
  - Available vs issued books
  - Most borrowed books
  - Least borrowed books
  - Member-wise borrowing report
  - Overdue books report
  - Lost and damaged books report
  - Monthly issue/return statistics
  - Annual library usage report
  - Export all reports to Excel/PDF\n  
- **Library Dashboard**
  - Total books count
  - Available books count\n  - Currently issued books
  - Overdue books count
  - Recent issues and returns
  - Popular books this month
\n## 9. Bartan / Utensils & Asset Records Module

### 9.1 Asset Types
- Plates (various sizes)
- Glasses / Cups
- Buckets
- Cooking pots
- Gas stove
- Gas cylinders
- Chairs
- Tables
- Mats / Carpets
- Tents / Canopies
- Sound system
- Fans / Coolers
- Other utensils / equipment

### 9.2 Asset Information Fields
- Asset ID (auto-generated)\n- Asset Name
- Category (Utensil / Kitchen / Event / Utility / Electronics)\n- Sub-Category
- Total Quantity
- Available Quantity
- Issued Quantity\n- Damaged Quantity
- Storage Location
- Condition (Excellent / Good / Repair Needed / Damaged / Unusable)
- Purchase Date
- Purchase Cost
- Supplier Name
- Warranty Period (if applicable)
- Last Maintenance Date
- Next Maintenance Due\n- Asset Photo (optional)
- Remarks

### 9.3 Usage / Issue Tracking Fields
- Issue ID (auto-generated)
- Asset ID and Name
- Issued For (Event Name / Person Name / Group)\n- Issue Purpose
- Issued To (Name and Contact)
- Issue Date and Time
- Expected Return Date\n- Actual Return Date
- Quantity Issued
- Quantity Returned
- Damaged Quantity
- Missing Quantity
- Condition on Return
- Issued By (Staff name)
- Return Received By
- Damage Charges (if applicable)
- Remarks\n- Status (Issued / Returned / Partially Returned / Overdue)\n
### 9.4 Complete Asset Management Features
- **Asset Registration**
  - Add new assets with complete details
  - Upload asset photos
  - Set storage location
  - Record purchase information
  - Bulk asset import via CSV
  - Generate asset tags/labels
  
- **Asset Issue & Return**
  - Issue assets for events or individuals
  - Record quantity issued
  - Set expected return date
  - Send issue confirmation
  - Record asset return
  - Check condition and quantity on return
  - Calculate damage charges
  - Partial return handling
  
- **Stock Management**
  - Real-time stock tracking
  - Available vs issued quantity
  - Low stock alerts
  - Stock adjustment entries
  - Stock audit functionality
  - Location-wise stock report
  \n- **Maintenance Tracking**
  - Schedule maintenance activities
  - Record maintenance history
  - Set maintenance reminders
  - Track repair costs
  - Maintenance due alerts
  \n- **Damage & Loss Management**
  - Record damaged assets
  - Track missing assets
  - Damage assessment and charges
  - Write-off damaged assets
  - Replacement tracking
  
- **Asset Reports**
  - Complete asset inventory report
  - Category-wise asset count
  - Available vs issued assets
  - Asset usage history
  - Most used assets
  - Damage and loss report
  - Maintenance schedule report
  - Asset valuation report
  - Event-wise asset usage\n  - Person-wise borrowing history
  - Overdue assets report
  - Export all reports to Excel/PDF

- **Asset Dashboard**
  - Total assets count
  - Available assets count
  - Currently issued assets\n  - Damaged assets count
  - Assets needing maintenance
  - Recent issues and returns
\n## 10. Dashboard & Reports\n
### 10.1 Dashboard Metrics
- Total members count (Active / Inactive)
- Today's collection amount
- This month's collection summary
- This year's collection total
- Kids Makhtab students count
- Women Makhtab students count
- Books issued count
- Overdue books count
- Assets currently issued\n- Upcoming activities
- Recent transactions
- Pending fee payments
- System notifications

### 10.2 Comprehensive Report Types
- **Financial Reports**
  - Daily collection summary
  - Monthly collection summary
  - Yearly collection summary
  - Donation type-wise breakdown
  - Payment mode-wise analysis
  - Member contribution report
  - Top donors list
  - Expense vs income report
  \n- **Member Reports**
  - Complete member directory
  - Active members list
  - Inactive members list
  - Family-wise grouping
  - Member contribution history
  \n- **Makhtab Reports**
  - Kids Makhtab attendance report
  - Women Makhtab attendance report
  - Fee collection report
  - Student progress report
  - Teacher-wise reports
  - Class/Batch-wise reports
  \n- **Library Reports**
  - Book inventory report
  - Issue and return report
  - Overdue books report
  - Member borrowing history
  - Popular books report
  - Lost and damaged books\n  
- **Asset Reports**
  - Asset inventory report
  - Asset usage report
  - Damage and loss report
  - Maintenance schedule\n  - Asset valuation report\n  \n- **Activity Reports**
  - Activity-wise expense report
  - Monthly activities summary
  - Participant statistics
  - Financial summary per activity
  \n- **Audit Reports**
  - Complete audit trail
  - User activity logs
  - Data change history
  - System access logs
\n### 10.3 Export Options
- PDF format with Masjid letterhead
- Excel format for data analysis
- Print-friendly format
- Email report directly
\n## 11. Audit & Transparency Features

### 11.1 Data Integrity
- No hard delete (soft delete with archive)
- Full edit logs with user, timestamp, and changes
- Version history for critical data
- Data backup before any bulk operation
- Restore deleted records (by Super Admin only)

### 11.2 Audit Controls
- Read-only auditor access role
- Monthly data lock option by Super Admin
- Complete audit trail for all transactions
- Change history tracking for all modules
- User activity monitoring
- Failed login attempt tracking
- Data export audit log

### 11.3 Security Features
- Secure password hashing\n- Session timeout management
- IP-based access control (optional)
- Two-factor authentication for Super Admin
- Data encryption for sensitive information
- Regular automated backups
- Manual backup and restore functionality

## 12. Technical Requirements

### 12.1 Technology Stack
- Frontend: PHP + HTML5 + CSS3 + JavaScript (ES6)
- Backend: PHP 7.4 or higher\n- Database: MySQL or SQLite
- Libraries: jQuery, Bootstrap 5, Chart.js, DataTables
- File Upload: Support for images and PDFs
- Hosting: Hostinger shared hosting compatible

### 12.2 Non-Functional Requirements
- Simple and intuitive user interface
- Mobile responsive design (works on all devices)
- Fast performance for up to 500 concurrent users
- Page load time under 3 seconds
- Secure authentication and authorization
- Data encryption for passwords and sensitive data
- Cross-browser compatibility (Chrome, Firefox, Safari, Edge)\n- Offline capability for critical functions (optional)

### 12.3 Deployment Requirements
- Complete application code with thorough testing
- All modules100% functional and tested
- Easy deployment: copy code to Hostinger\n- Simple database credential configuration in config file
- Auto database table creation on first run
- Sample data for testing (optional)
- Ready to use immediately after DB setup
- Comprehensive admin user guide included
- Video tutorial for setup and usage

### 12.4 Testing Requirements
- Unit testing for all core functions
- Integration testing for all modules
- User acceptance testing checklist
- Performance testing for 500 users
- Security testing and vulnerability assessment
- Mobile responsiveness testing
- Cross-browser compatibility testing
- Test cases documentation
\n## 13. System Design Style\n
- Clean and professional interface with Islamic aesthetic elements
- Primary color scheme: Deep green (#2C5F2D) and gold accents (#D4AF37) reflecting traditional Islamic design
- Card-based layout for organized information display with subtle borders
- Soft shadows (02px 8px rgba(0,0,0,0.1)) and rounded corners (4px radius) for modern feel
- Clear typography: Primary font 'Segoe UI' with 16px base size for readability
- Responsive grid layout adapting seamlessly to mobile, tablet, and desktop screens
- Icon-based navigation menu with clear labels using Font Awesome icons
- Consistent 16px spacing between elements and 24px section padding
- Data tables with alternating row colors and hover effects for better readability
- Form inputs with clear labels, validation messages, and focus states
- Success/error notifications with color-coded alerts (green for success, red for errors)\n- Loading indicators for async operations
- Breadcrumb navigation for easy page tracking