import { UserRole } from '@/types';

// Check if user has required role
export const hasRole = (userRole: UserRole, requiredRoles: UserRole[]): boolean => {
  return requiredRoles.includes(userRole);
};

// Get menu items based on role
export const getMenuItemsForRole = (role: UserRole) => {
  const allMenuItems = [
    { key: 'dashboard', label: 'Dashboard', icon: 'bi-speedometer2', roles: ['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL', 'HOD', 'TEACHER', 'STUDENT'] },
    { key: 'attendance', label: 'Attendance', icon: 'bi-calendar-check', roles: ['SUPER_ADMIN', 'ADMIN', 'HOD', 'TEACHER'] },
    { key: 'students', label: 'Students', icon: 'bi-people', roles: ['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL', 'HOD', 'TEACHER'] },
    { key: 'teachers', label: 'Teachers', icon: 'bi-person-badge', roles: ['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL', 'HOD'] },
    { key: 'courses', label: 'Courses', icon: 'bi-book', roles: ['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL', 'HOD'] },
    { key: 'reports', label: 'Reports', icon: 'bi-bar-chart', roles: ['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL', 'HOD'] },
    { key: 'profile', label: 'Profile', icon: 'bi-person-circle', roles: ['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL', 'HOD', 'TEACHER', 'STUDENT'] },
  ];

  return allMenuItems.filter((item) => item.roles.includes(role));
};

// Format date for display
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

// Format time for display
export const formatTime = (timeString: string): string => {
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

// Calculate attendance percentage
export const calculateAttendancePercentage = (present: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((present / total) * 100);
};

// Get status badge variant
export const getStatusVariant = (status: string): string => {
  switch (status) {
    case 'PRESENT':
    case 'COMPLETED':
      return 'success';
    case 'ABSENT':
    case 'CANCELLED':
      return 'danger';
    case 'LATE':
      return 'warning';
    case 'PENDING':
      return 'secondary';
    default:
      return 'info';
  }
};

// Generate initials from name
export const getInitials = (firstName: string, lastName: string): string => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};
