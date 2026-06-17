// User roles in the system
export type UserRole = 
  | 'SUPER_ADMIN' 
  | 'ADMIN' 
  | 'PRINCIPAL' 
  | 'HOD' 
  | 'TEACHER' 
  | 'STUDENT';

// Department types
export type DepartmentName = 'Computer Science' | 'Electronics' | 'Mechanical';

export interface Department {
  id: string;
  name: DepartmentName;
  code: string;
  hodId: string;
}

// Course types
export type CourseType = 'B.Tech';

export interface Course {
  id: string;
  name: string;
  type: CourseType;
  departmentId: string;
  duration: number; // in years
}

// Semester info
export interface Semester {
  number: number;
  courseId: string;
}

// Division types
export type DivisionName = 'A' | 'B' | 'C';

export interface Division {
  id: string;
  name: DivisionName;
  semesterId: string;
  courseId: string;
  departmentId: string;
}

// Subject categories
export type SubjectCategory = 'Theory' | 'Practical' | 'Lab';

export interface Subject {
  id: string;
  name: string;
  code: string;
  category: SubjectCategory;
  credits: number;
  semesterId: string;
  departmentId: string;
}

// Base user interface
export interface User {
  id: string;
  email: string;
  password: string; // In real app, this would be hashed
  firstName: string;
  lastName: string;
  role: UserRole;
  departmentId?: string;
  phone: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

// Teacher extends User
export interface Teacher extends User {
  role: 'TEACHER' | 'HOD' | 'PRINCIPAL' | 'ADMIN' | 'SUPER_ADMIN';
  qualification: string;
  experience: number; // in years
  subjects: string[]; // subject IDs
}

// Student specific data
export interface Student extends User {
  role: 'STUDENT';
  rollNumber: string;
  enrollmentNumber: string;
  divisionId: string;
  semesterId: string;
  courseId: string;
  departmentId: string;
  dateOfBirth: string;
  address: string;
  parentName: string;
  parentPhone: string;
  admissionYear: number;
}

// Teacher allocation - which teacher teaches what
export interface TeacherAllocation {
  id: string;
  teacherId: string;
  subjectId: string;
  divisionId: string;
  academicYear: string;
}

// Attendance session - a class lecture
export interface AttendanceSession {
  id: string;
  subjectId: string;
  divisionId: string;
  teacherId: string;
  date: string;
  lectureNumber: number;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
  updatedAt: string;
}

// Attendance record for a student
export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE';

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentId: string;
  status: AttendanceStatus;
  remarks?: string;
  markedAt: string;
  markedBy: string; // teacher ID
}

// Dashboard stats types
export interface TeacherDashboardStats {
  totalClassesToday: number;
  pendingAttendanceSheets: number;
  averageClassAttendance: number;
  upcomingLectures: UpcomingLecture[];
}

export interface UpcomingLecture {
  id: string;
  subjectName: string;
  divisionName: string;
  time: string;
  room: string;
  isPending: boolean;
}

export interface StudentDashboardStats {
  overallAttendancePercentage: number;
  presentDays: number;
  absentDays: number;
  totalDays: number;
  recentAttendance: RecentAttendanceRecord[];
}

export interface RecentAttendanceRecord {
  date: string;
  subjectName: string;
  status: AttendanceStatus;
  lectureNumber: number;
}

export interface PrincipalDashboardStats {
  totalStudents: number;
  totalTeachers: number;
  todayOverallAttendance: number;
  departmentBreakdown: DepartmentStats[];
}

export interface DepartmentStats {
  departmentName: string;
  studentCount: number;
  attendancePercentage: number;
}

// Login credentials
export interface LoginCredentials {
  email: string;
  password: string;
}

// Auth state
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Form types
export interface LoginFormValues {
  email: string;
  password: string;
}

export interface ChangePasswordFormValues {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
