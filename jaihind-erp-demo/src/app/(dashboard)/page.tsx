'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { students, subjects, attendanceRecords, teachers } from '@/lib/mockData';
import { useData } from '@/context/DataContext';
import { calculateAttendancePercentage, formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { sessions, records } = useData();

  if (!user) return null;

  // Calculate stats based on role
  const renderDashboardContent = () => {
    switch (user.role) {
      case 'TEACHER':
      case 'HOD':
      case 'PRINCIPAL':
      case 'SUPER_ADMIN':
      case 'ADMIN':
        return <TeacherDashboard user={user} sessions={sessions} records={records} />;
      case 'STUDENT':
        return <StudentDashboard user={user} records={records} />;
      default:
        return <TeacherDashboard user={user} sessions={sessions} records={records} />;
    }
  };

  return <Container fluid>{renderDashboardContent()}</Container>;
}

interface TeacherDashboardProps {
  user: any;
  sessions: any[];
  records: any[];
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user, sessions, records }) => {
  const today = new Date().toISOString().split('T')[0];
  
  const todaysSessions = sessions.filter((s) => s.date === today && s.teacherId === user.id);
  const pendingSessions = sessions.filter(
    (s) => s.status === 'PENDING' && s.teacherId === user.id
  );

  // Calculate average attendance for completed sessions
  const completedSessions = sessions.filter(
    (s) => s.status === 'COMPLETED' && s.teacherId === user.id
  );
  
  let avgAttendance = 0;
  if (completedSessions.length > 0) {
    const totalAttendance = completedSessions.reduce((acc, session) => {
      const sessionRecords = records.filter((r) => r.sessionId === session.id);
      const presentCount = sessionRecords.filter((r) => r.status === 'PRESENT' || r.status === 'LATE').length;
      return acc + (sessionRecords.length > 0 ? (presentCount / sessionRecords.length) * 100 : 0);
    }, 0);
    avgAttendance = Math.round(totalAttendance / completedSessions.length);
  }

  return (
    <>
      <div className="mb-4">
        <h2>Hello, {user.firstName} {user.lastName}</h2>
        <p className="text-muted">Welcome to your dashboard</p>
      </div>

      <Row className="g-4 mb-4">
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="stats-icon primary">
                <i className="bi bi-calendar-event"></i>
              </div>
              <div className="stats-value">{todaysSessions.length}</div>
              <p className="stats-label">Classes Today</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="stats-icon warning">
                <i className="bi bi-clipboard-data"></i>
              </div>
              <div className="stats-value">{pendingSessions.length}</div>
              <p className="stats-label">Pending Attendance Sheets</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="stats-icon success">
                <i className="bi bi-graph-up"></i>
              </div>
              <div className="stats-value">{avgAttendance}%</div>
              <p className="stats-label">Avg Class Attendance</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={8}>
          <Card>
            <Card.Header>Upcoming Lectures</Card.Header>
            <Card.Body>
              {pendingSessions.length > 0 ? (
                <div className="list-group">
                  {pendingSessions.slice(0, 5).map((session) => (
                    <a
                      key={session.id}
                      href={`/attendance/${session.id}`}
                      className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>Lecture {session.lectureNumber}</strong>
                        <div className="text-muted small">
                          {formatDate(session.date)} | {session.startTime} - {session.endTime}
                        </div>
                      </div>
                      <span className="badge bg-warning text-dark">Pending</span>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <i className="bi bi-check-circle"></i>
                  <h5>All caught up!</h5>
                  <p>No pending attendance sheets</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Header>Quick Actions</Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <a href="/attendance" className="btn btn-primary">
                  <i className="bi bi-calendar-check me-2"></i>
                  Mark Attendance
                </a>
                <button className="btn btn-outline-secondary">
                  <i className="bi bi-file-earmark-text me-2"></i>
                  View Reports
                </button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

interface StudentDashboardProps {
  user: any;
  records: any[];
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, records }) => {
  const studentRecords = records.filter((r) => r.studentId === user.id);
  const totalDays = studentRecords.length;
  const presentDays = studentRecords.filter((r) => r.status === 'PRESENT' || r.status === 'LATE').length;
  const absentDays = studentRecords.filter((r) => r.status === 'ABSENT').length;
  const attendancePercentage = calculateAttendancePercentage(presentDays, totalDays);

  // Get recent attendance (last 5)
  const recentAttendance = studentRecords
    .sort((a, b) => new Date(b.markedAt).getTime() - new Date(a.markedAt).getTime())
    .slice(0, 5);

  return (
    <>
      <div className="mb-4">
        <h2>Welcome, {user.firstName} {user.lastName}</h2>
        <p className="text-muted">Roll No: {(user as any).rollNumber || 'N/A'}</p>
      </div>

      <Row className="g-4 mb-4">
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="stats-icon primary">
                <i className="bi bi-percent"></i>
              </div>
              <div className="stats-value">{attendancePercentage}%</div>
              <p className="stats-label">Overall Attendance</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="stats-icon success">
                <i className="bi bi-check-circle"></i>
              </div>
              <div className="stats-value">{presentDays}</div>
              <p className="stats-label">Present Days</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="stats-card">
            <Card.Body>
              <div className="stats-icon danger">
                <i className="bi bi-x-circle"></i>
              </div>
              <div className="stats-value">{absentDays}</div>
              <p className="stats-label">Absent Days</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={8}>
          <Card>
            <Card.Header>Recent Attendance History</Card.Header>
            <Card.Body>
              {recentAttendance.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentAttendance.map((record) => (
                        <tr key={record.id}>
                          <td>{formatDate(record.markedAt)}</td>
                          <td>
                            <span className={`badge bg-${
                              record.status === 'PRESENT' ? 'success' :
                              record.status === 'ABSENT' ? 'danger' : 'warning'
                            }`}>
                              {record.status}
                            </span>
                          </td>
                          <td>{record.remarks || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <i className="bi bi-inbox"></i>
                  <h5>No attendance records</h5>
                  <p>Your attendance will appear here once marked</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Header>Profile Summary</Card.Header>
            <Card.Body>
              <div className="text-center mb-3">
                <div className="user-avatar mx-auto mb-2" style={{ width: 80, height: 80, fontSize: '2rem' }}>
                  {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </div>
                <h5>{user.firstName} {user.lastName}</h5>
                <p className="text-muted small">{user.email}</p>
              </div>
              <hr />
              <div className="small">
                <p className="mb-2"><strong>Department:</strong> Computer Science</p>
                <p className="mb-2"><strong>Roll No:</strong> {(user as any).rollNumber || 'N/A'}</p>
                <p className="mb-0"><strong>Email:</strong> {user.email}</p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};
