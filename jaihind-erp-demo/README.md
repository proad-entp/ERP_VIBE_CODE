# JaiHind College ERP - Interactive Static Demo

A high-fidelity, fully interactive static demo of the JaiHind College ERP System (Phase 1).

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Demo Credentials

Use these credentials to login as different roles:

| Role | Email | Password |
|------|-------|----------|
| Teacher | sharma@jaihind.edu | password123 |
| Student | rahul.verma@jaihind.edu | password123 |
| Principal | principal@jaihind.edu | password123 |
| HOD | hod.cs@jaihind.edu | password123 |
| Super Admin | superadmin@jaihind.edu | password123 |

## ✨ Features Implemented

### 1. Authentication System
- Login page with form validation
- Role-based authentication
- Session persistence via localStorage
- Protected routes
- Logout functionality

### 2. Role-Based Dashboards

**Teacher Dashboard:**
- Welcome message with name
- Stats cards (Classes Today, Pending Sheets, Avg Attendance)
- Upcoming lectures list
- Quick action buttons

**Student Dashboard:**
- Overall attendance percentage
- Present/Absent day counts
- Recent attendance history table
- Profile summary card

**Principal/HOD Dashboard:**
- Same as teacher dashboard with access to more features

### 3. Attendance Module

**Session List Page:**
- Filter sessions by date
- View session status (Pending/Completed)
- Click to mark attendance

**Mark Attendance Page:**
- Interactive student table
- Status toggles (Present/Absent/Late)
- Bulk actions (Mark All Present/Absent)
- Remarks field for each student
- Save functionality with localStorage persistence
- Success toast notification
- Auto-redirect after save

### 4. Profile Management
- View profile information
- Change password form with validation
- Account information display

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **UI Components:** React Bootstrap
- **State Management:** React Context API
- **Form Handling:** React Hook Form + Yup
- **Icons:** Bootstrap Icons (via React Icons)
- **Data Persistence:** localStorage

## 📁 Project Structure

```
jaihind-erp-demo/
├── public/
│   └── assets/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   └── login/
│   │   │       └── page.tsx
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── attendance/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [sessionId]/
│   │   │   │       └── page.tsx
│   │   │   └── profile/
│   │   │       └── page.tsx
│   │   ├── layout.tsx
│   │   └── providers.tsx
│   ├── components/
│   │   └── layout/
│   │       ├── DashboardLayout.tsx
│   │       ├── Navbar.tsx
│   │       └── Sidebar.tsx
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── DataContext.tsx
│   ├── lib/
│   │   ├── mockData.ts
│   │   ├── utils.ts
│   │   └── validators.ts
│   ├── styles/
│   │   └── globals.css
│   └── types/
│       └── index.ts
├── package.json
├── tsconfig.json
└── next.config.mjs
```

## 🎨 UI/UX Highlights

- Professional color scheme (Blues, Whites, Grays)
- Responsive design (Desktop, Tablet, Mobile)
- Interactive feedback (Loading spinners, Success/Error alerts)
- Empty states with friendly messages
- Active navigation highlighting
- Smooth transitions and hover effects

## 💾 Data Persistence

The demo uses localStorage to persist:
- User session (token and user data)
- Attendance sessions state
- Attendance records

This means:
- Login persists across page refreshes
- Marked attendance remains saved
- Session status updates are preserved

## 🔐 Security Notes

⚠️ **This is a demo application only!**

- Passwords are stored in plain text in mock data
- No real authentication or encryption
- No backend API calls
- All data is client-side only
- Do not use real credentials

## 📝 Testing the Attendance Flow

1. Login as a teacher (sharma@jaihind.edu)
2. Navigate to "Attendance" from sidebar
3. Click on any "Pending" session
4. Mark attendance for students
5. Click "Save Attendance"
6. Observe the success message and redirect
7. Return to Attendance list - session now shows "Completed"
8. Refresh the page - data persists!

## 🎯 Future Enhancements (Not in Phase 1)

- Student enrollment management
- Teacher allocation interface
- Report generation
- Timetable management
- Notice board
- Assignment submission
- Grade management

---

Built with ❤️ for JaiHind College
