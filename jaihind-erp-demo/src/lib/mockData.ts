import {
  Department,
  Course,
  Semester,
  Division,
  Subject,
  User,
  Teacher,
  Student,
  TeacherAllocation,
  AttendanceSession,
  AttendanceRecord,
} from '@/types';

// Helper to generate dates
const getToday = () => new Date().toISOString().split('T')[0];
const getYesterday = () => {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().split('T')[0];
};
const getDateBefore = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
};

// ==================== DEPARTMENTS ====================
export const departments: Department[] = [
  {
    id: 'dept-cs',
    name: 'Computer Science',
    code: 'CS',
    hodId: 'user-hod-cs',
  },
  {
    id: 'dept-ec',
    name: 'Electronics',
    code: 'EC',
    hodId: 'user-hod-ec',
  },
  {
    id: 'dept-me',
    name: 'Mechanical',
    code: 'ME',
    hodId: 'user-hod-me',
  },
];

// ==================== COURSES ====================
export const courses: Course[] = [
  {
    id: 'course-btech-cs',
    name: 'B.Tech Computer Science',
    type: 'B.Tech',
    departmentId: 'dept-cs',
    duration: 4,
  },
  {
    id: 'course-btech-ec',
    name: 'B.Tech Electronics',
    type: 'B.Tech',
    departmentId: 'dept-ec',
    duration: 4,
  },
  {
    id: 'course-btech-me',
    name: 'B.Tech Mechanical',
    type: 'B.Tech',
    departmentId: 'dept-me',
    duration: 4,
  },
];

// ==================== SEMESTERS ====================
export const semesters: Semester[] = [
  { number: 1, courseId: 'course-btech-cs' },
  { number: 2, courseId: 'course-btech-cs' },
  { number: 3, courseId: 'course-btech-cs' },
  { number: 4, courseId: 'course-btech-cs' },
  { number: 5, courseId: 'course-btech-cs' },
  { number: 6, courseId: 'course-btech-cs' },
  { number: 7, courseId: 'course-btech-cs' },
  { number: 8, courseId: 'course-btech-cs' },
  { number: 1, courseId: 'course-btech-ec' },
  { number: 2, courseId: 'course-btech-ec' },
  { number: 3, courseId: 'course-btech-ec' },
  { number: 4, courseId: 'course-btech-ec' },
];

// ==================== DIVISIONS ====================
export const divisions: Division[] = [
  { id: 'div-cs-sem4-a', name: 'A', semesterId: 'course-btech-cs', courseId: 'course-btech-cs', departmentId: 'dept-cs' },
  { id: 'div-cs-sem4-b', name: 'B', semesterId: 'course-btech-cs', courseId: 'course-btech-cs', departmentId: 'dept-cs' },
  { id: 'div-cs-sem4-c', name: 'C', semesterId: 'course-btech-cs', courseId: 'course-btech-cs', departmentId: 'dept-cs' },
  { id: 'div-ec-sem4-a', name: 'A', semesterId: 'course-btech-ec', courseId: 'course-btech-ec', departmentId: 'dept-ec' },
];

// Note: For simplicity, semesterId stores courseId in this mock

// ==================== SUBJECTS ====================
export const subjects: Subject[] = [
  {
    id: 'sub-ds',
    name: 'Data Structures',
    code: 'CS201',
    category: 'Theory',
    credits: 4,
    semesterId: 'course-btech-cs',
    departmentId: 'dept-cs',
  },
  {
    id: 'sub-algo',
    name: 'Design & Analysis of Algorithms',
    code: 'CS202',
    category: 'Theory',
    credits: 4,
    semesterId: 'course-btech-cs',
    departmentId: 'dept-cs',
  },
  {
    id: 'sub-dbms',
    name: 'Database Management Systems',
    code: 'CS203',
    category: 'Theory',
    credits: 4,
    semesterId: 'course-btech-cs',
    departmentId: 'dept-cs',
  },
  {
    id: 'sub-os',
    name: 'Operating Systems',
    code: 'CS204',
    category: 'Theory',
    credits: 4,
    semesterId: 'course-btech-cs',
    departmentId: 'dept-cs',
  },
  {
    id: 'sub-ds-lab',
    name: 'Data Structures Lab',
    code: 'CS251',
    category: 'Lab',
    credits: 2,
    semesterId: 'course-btech-cs',
    departmentId: 'dept-cs',
  },
  {
    id: 'sub-ec-math',
    name: 'Engineering Mathematics',
    code: 'EC101',
    category: 'Theory',
    credits: 4,
    semesterId: 'course-btech-ec',
    departmentId: 'dept-ec',
  },
];

// ==================== USERS ====================
export const users: User[] = [
  // Super Admin
  {
    id: 'user-superadmin',
    email: 'superadmin@jaihind.edu',
    password: 'password123',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    role: 'SUPER_ADMIN',
    phone: '+91-9876543210',
    isActive: true,
    createdAt: '2023-01-01',
  },
  // Principal
  {
    id: 'user-principal',
    email: 'principal@jaihind.edu',
    password: 'password123',
    firstName: 'Dr. Sunita',
    lastName: 'Deshmukh',
    role: 'PRINCIPAL',
    phone: '+91-9876543211',
    isActive: true,
    createdAt: '2023-01-01',
  },
  // HOD Computer Science
  {
    id: 'user-hod-cs',
    email: 'hod.cs@jaihind.edu',
    password: 'password123',
    firstName: 'Dr. Anil',
    lastName: 'Patil',
    role: 'HOD',
    departmentId: 'dept-cs',
    phone: '+91-9876543212',
    isActive: true,
    createdAt: '2023-01-01',
  },
  // HOD Electronics
  {
    id: 'user-hod-ec',
    email: 'hod.ec@jaihind.edu',
    password: 'password123',
    firstName: 'Dr. Meera',
    lastName: 'Joshi',
    role: 'HOD',
    departmentId: 'dept-ec',
    phone: '+91-9876543213',
    isActive: true,
    createdAt: '2023-01-01',
  },
  // Teacher - Prof. Sharma
  {
    id: 'user-teacher-sharma',
    email: 'sharma@jaihind.edu',
    password: 'password123',
    firstName: 'Prof. Rakesh',
    lastName: 'Sharma',
    role: 'TEACHER',
    departmentId: 'dept-cs',
    phone: '+91-9876543214',
    isActive: true,
    createdAt: '2023-06-01',
  },
  // Teacher - Prof. Kulkarni
  {
    id: 'user-teacher-kulkarni',
    email: 'kulkarni@jaihind.edu',
    password: 'password123',
    firstName: 'Prof. Priya',
    lastName: 'Kulkarni',
    role: 'TEACHER',
    departmentId: 'dept-cs',
    phone: '+91-9876543215',
    isActive: true,
    createdAt: '2023-06-01',
  },
  // Student - Rahul Verma
  {
    id: 'user-student-rahul',
    email: 'rahul.verma@jaihind.edu',
    password: 'password123',
    firstName: 'Rahul',
    lastName: 'Verma',
    role: 'STUDENT',
    departmentId: 'dept-cs',
    phone: '+91-9876543220',
    isActive: true,
    createdAt: '2023-07-01',
  },
  // Student - Priyanka Singh
  {
    id: 'user-student-priyanka',
    email: 'priyanka.singh@jaihind.edu',
    password: 'password123',
    firstName: 'Priyanka',
    lastName: 'Singh',
    role: 'STUDENT',
    departmentId: 'dept-cs',
    phone: '+91-9876543221',
    isActive: true,
    createdAt: '2023-07-01',
  },
  // Student - Amit Patel
  {
    id: 'user-student-amit',
    email: 'amit.patel@jaihind.edu',
    password: 'password123',
    firstName: 'Amit',
    lastName: 'Patel',
    role: 'STUDENT',
    departmentId: 'dept-cs',
    phone: '+91-9876543222',
    isActive: true,
    createdAt: '2023-07-01',
  },
  // Student - Sneha Desai
  {
    id: 'user-student-sneha',
    email: 'sneha.desai@jaihind.edu',
    password: 'password123',
    firstName: 'Sneha',
    lastName: 'Desai',
    role: 'STUDENT',
    departmentId: 'dept-cs',
    phone: '+91-9876543223',
    isActive: true,
    createdAt: '2023-07-01',
  },
  // Student - Vikram Rao
  {
    id: 'user-student-vikram',
    email: 'vikram.rao@jaihind.edu',
    password: 'password123',
    firstName: 'Vikram',
    lastName: 'Rao',
    role: 'STUDENT',
    departmentId: 'dept-cs',
    phone: '+91-9876543224',
    isActive: true,
    createdAt: '2023-07-01',
  },
];

// ==================== TEACHER EXTENSIONS ====================
export const teachers: Teacher[] = users.filter(
  (u): u is Teacher => ['TEACHER', 'HOD', 'PRINCIPAL', 'ADMIN', 'SUPER_ADMIN'].includes(u.role)
).map((u) => ({
  ...u,
  qualification: 'M.Tech',
  experience: u.role === 'PRINCIPAL' ? 20 : u.role === 'HOD' ? 12 : 5,
  subjects: u.id === 'user-teacher-sharma' 
    ? ['sub-ds', 'sub-algo'] 
    : u.id === 'user-teacher-kulkarni'
    ? ['sub-dbms', 'sub-os']
    : [],
}));

// ==================== STUDENT EXTENSIONS ====================
export const students: Student[] = [
  {
    ...users.find((u) => u.id === 'user-student-rahul')!,
    role: 'STUDENT',
    rollNumber: 'CS20A001',
    enrollmentNumber: 'ENR2020CS001',
    divisionId: 'div-cs-sem4-a',
    semesterId: 'course-btech-cs',
    courseId: 'course-btech-cs',
    departmentId: 'dept-cs',
    dateOfBirth: '2002-05-15',
    address: '123 MG Road, Mumbai, Maharashtra',
    parentName: 'Suresh Verma',
    parentPhone: '+91-9876543230',
    admissionYear: 2020,
  },
  {
    ...users.find((u) => u.id === 'user-student-priyanka')!,
    role: 'STUDENT',
    rollNumber: 'CS20A002',
    enrollmentNumber: 'ENR2020CS002',
    divisionId: 'div-cs-sem4-a',
    semesterId: 'course-btech-cs',
    courseId: 'course-btech-cs',
    departmentId: 'dept-cs',
    dateOfBirth: '2002-08-22',
    address: '456 Park Street, Pune, Maharashtra',
    parentName: 'Rajesh Singh',
    parentPhone: '+91-9876543231',
    admissionYear: 2020,
  },
  {
    ...users.find((u) => u.id === 'user-student-amit')!,
    role: 'STUDENT',
    rollNumber: 'CS20A003',
    enrollmentNumber: 'ENR2020CS003',
    divisionId: 'div-cs-sem4-a',
    semesterId: 'course-btech-cs',
    courseId: 'course-btech-cs',
    departmentId: 'dept-cs',
    dateOfBirth: '2002-03-10',
    address: '789 Station Road, Nagpur, Maharashtra',
    parentName: 'Mahesh Patel',
    parentPhone: '+91-9876543232',
    admissionYear: 2020,
  },
  {
    ...users.find((u) => u.id === 'user-student-sneha')!,
    role: 'STUDENT',
    rollNumber: 'CS20A004',
    enrollmentNumber: 'ENR2020CS004',
    divisionId: 'div-cs-sem4-a',
    semesterId: 'course-btech-cs',
    courseId: 'course-btech-cs',
    departmentId: 'dept-cs',
    dateOfBirth: '2002-11-05',
    address: '321 Lake View, Nashik, Maharashtra',
    parentName: 'Anil Desai',
    parentPhone: '+91-9876543233',
    admissionYear: 2020,
  },
  {
    ...users.find((u) => u.id === 'user-student-vikram')!,
    role: 'STUDENT',
    rollNumber: 'CS20A005',
    enrollmentNumber: 'ENR2020CS005',
    divisionId: 'div-cs-sem4-a',
    semesterId: 'course-btech-cs',
    courseId: 'course-btech-cs',
    departmentId: 'dept-cs',
    dateOfBirth: '2002-07-18',
    address: '654 Garden Lane, Aurangabad, Maharashtra',
    parentName: 'Krishna Rao',
    parentPhone: '+91-9876543234',
    admissionYear: 2020,
  },
];

// ==================== TEACHER ALLOCATIONS ====================
export const teacherAllocations: TeacherAllocation[] = [
  {
    id: 'alloc-001',
    teacherId: 'user-teacher-sharma',
    subjectId: 'sub-ds',
    divisionId: 'div-cs-sem4-a',
    academicYear: '2024-25',
  },
  {
    id: 'alloc-002',
    teacherId: 'user-teacher-sharma',
    subjectId: 'sub-algo',
    divisionId: 'div-cs-sem4-a',
    academicYear: '2024-25',
  },
  {
    id: 'alloc-003',
    teacherId: 'user-teacher-kulkarni',
    subjectId: 'sub-dbms',
    divisionId: 'div-cs-sem4-a',
    academicYear: '2024-25',
  },
  {
    id: 'alloc-004',
    teacherId: 'user-teacher-kulkarni',
    subjectId: 'sub-os',
    divisionId: 'div-cs-sem4-a',
    academicYear: '2024-25',
  },
];

// ==================== ATTENDANCE SESSIONS ====================
export const attendanceSessions: AttendanceSession[] = [
  // Past completed sessions for Prof. Sharma
  {
    id: 'session-001',
    subjectId: 'sub-ds',
    divisionId: 'div-cs-sem4-a',
    teacherId: 'user-teacher-sharma',
    date: getDateBefore(5),
    lectureNumber: 1,
    startTime: '09:00',
    endTime: '10:00',
    status: 'COMPLETED',
    createdAt: getDateBefore(6),
    updatedAt: getDateBefore(5),
  },
  {
    id: 'session-002',
    subjectId: 'sub-ds',
    divisionId: 'div-cs-sem4-a',
    teacherId: 'user-teacher-sharma',
    date: getDateBefore(4),
    lectureNumber: 2,
    startTime: '09:00',
    endTime: '10:00',
    status: 'COMPLETED',
    createdAt: getDateBefore(5),
    updatedAt: getDateBefore(4),
  },
  {
    id: 'session-003',
    subjectId: 'sub-algo',
    divisionId: 'div-cs-sem4-a',
    teacherId: 'user-teacher-sharma',
    date: getDateBefore(3),
    lectureNumber: 1,
    startTime: '11:00',
    endTime: '12:00',
    status: 'COMPLETED',
    createdAt: getDateBefore(4),
    updatedAt: getDateBefore(3),
  },
  {
    id: 'session-004',
    subjectId: 'sub-ds',
    divisionId: 'div-cs-sem4-a',
    teacherId: 'user-teacher-sharma',
    date: getDateBefore(2),
    lectureNumber: 3,
    startTime: '09:00',
    endTime: '10:00',
    status: 'COMPLETED',
    createdAt: getDateBefore(3),
    updatedAt: getDateBefore(2),
  },
  {
    id: 'session-005',
    subjectId: 'sub-algo',
    divisionId: 'div-cs-sem4-a',
    teacherId: 'user-teacher-sharma',
    date: getYesterday(),
    lectureNumber: 2,
    startTime: '11:00',
    endTime: '12:00',
    status: 'COMPLETED',
    createdAt: getDateBefore(2),
    updatedAt: getYesterday(),
  },
  // Pending session for today
  {
    id: 'session-006',
    subjectId: 'sub-ds',
    divisionId: 'div-cs-sem4-a',
    teacherId: 'user-teacher-sharma',
    date: getToday(),
    lectureNumber: 4,
    startTime: '09:00',
    endTime: '10:00',
    status: 'PENDING',
    createdAt: getToday(),
    updatedAt: getToday(),
  },
  // Another pending session
  {
    id: 'session-007',
    subjectId: 'sub-algo',
    divisionId: 'div-cs-sem4-a',
    teacherId: 'user-teacher-sharma',
    date: getToday(),
    lectureNumber: 3,
    startTime: '11:00',
    endTime: '12:00',
    status: 'PENDING',
    createdAt: getToday(),
    updatedAt: getToday(),
  },
];

// ==================== ATTENDANCE RECORDS ====================
// Generate random attendance records for past sessions
const generateAttendanceRecords = (): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  const completedSessions = attendanceSessions.filter((s) => s.status === 'COMPLETED');

  completedSessions.forEach((session, index) => {
    students.forEach((student, studentIndex) => {
      // Create a pattern - some students have better attendance than others
      const attendancePattern = (studentIndex + index) % 5;
      let status: AttendanceStatus = 'PRESENT';
      
      if (attendancePattern === 0) {
        status = 'ABSENT';
      } else if (attendancePattern === 1) {
        status = Math.random() > 0.7 ? 'LATE' : 'PRESENT';
      }

      records.push({
        id: `record-${session.id}-${student.id}`,
        sessionId: session.id,
        studentId: student.id,
        status,
        remarks: status === 'LATE' ? 'Arrived 10 minutes late' : undefined,
        markedAt: session.updatedAt,
        markedBy: session.teacherId,
      });
    });
  });

  return records;
};

export const attendanceRecords: AttendanceRecord[] = generateAttendanceRecords();

// ==================== HELPER FUNCTIONS ====================

// Get initial data from localStorage or use defaults
export const getInitialData = () => {
  if (typeof window === 'undefined') {
    return {
      sessions: attendanceSessions,
      records: attendanceRecords,
    };
  }

  const storedSessions = localStorage.getItem('jaihind_erp_sessions');
  const storedRecords = localStorage.getItem('jaihind_erp_records');

  return {
    sessions: storedSessions ? JSON.parse(storedSessions) : attendanceSessions,
    records: storedRecords ? JSON.parse(storedRecords) : attendanceRecords,
  };
};

// Save sessions to localStorage
export const saveSessions = (sessions: AttendanceSession[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('jaihind_erp_sessions', JSON.stringify(sessions));
  }
};

// Save records to localStorage
export const saveRecords = (records: AttendanceRecord[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('jaihind_erp_records', JSON.stringify(records));
  }
};

// Export all mock data as a single object
export const mockData = {
  departments,
  courses,
  semesters,
  divisions,
  subjects,
  users,
  teachers,
  students,
  teacherAllocations,
  attendanceSessions,
  attendanceRecords,
};
