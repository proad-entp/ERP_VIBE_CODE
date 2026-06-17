'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Badge from 'react-bootstrap/Badge';
import Alert from 'react-bootstrap/Alert';
import { useData } from '@/context/DataContext';
import { subjects, divisions } from '@/lib/mockData';
import { AttendanceStatus, AttendanceRecord, Student } from '@/types';
import { formatDate, formatTime } from '@/lib/utils';

interface StudentAttendanceState {
  [studentId: string]: {
    status: AttendanceStatus;
    remarks: string;
  };
}

export default function MarkAttendancePage() {
  const { user } = useAuth();
  const router = useRouter();
  const params = useParams();
  const sessionId = params.sessionId as string;

  const { sessions, updateSession, addRecords, getRecordsForSession, students } = useData();
  const session = sessions.find((s) => s.id === sessionId);

  const [attendanceState, setAttendanceState] = useState<StudentAttendanceState>({});
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [subject, setSubject] = useState<any>(null);
  const [division, setDivision] = useState<any>(null);

  useEffect(() => {
    if (session) {
      setSubject(subjects.find((s) => s.id === session.subjectId));
      setDivision(divisions.find((d) => d.id === session.divisionId));
      
      // Get existing records if session was already marked
      const existingRecords = getRecordsForSession(sessionId);
      if (existingRecords.length > 0) {
        const initialState: StudentAttendanceState = {};
        existingRecords.forEach((record) => {
          initialState[record.studentId] = {
            status: record.status,
            remarks: record.remarks || '',
          };
        });
        setAttendanceState(initialState);
      } else {
        // Initialize all students as present by default
        const initialState: StudentAttendanceState = {};
        students.forEach((student) => {
          initialState[student.id] = {
            status: 'PRESENT',
            remarks: '',
          };
        });
        setAttendanceState(initialState);
      }
    }
  }, [session, sessionId, getRecordsForSession, students]);

  if (!user || !session) {
    return (
      <Container fluid>
        <div className="text-center py-5">
          <h4>Loading...</h4>
        </div>
      </Container>
    );
  }

  // Filter students for this division
  const divisionStudents = students.filter((s) => s.divisionId === session.divisionId);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceState((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status,
      },
    }));
  };

  const handleRemarksChange = (studentId: string, remarks: string) => {
    setAttendanceState((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        remarks,
      },
    }));
  };

  const handleMarkAll = (status: AttendanceStatus) => {
    const newState: StudentAttendanceState = {};
    divisionStudents.forEach((student) => {
      newState[student.id] = {
        status,
        remarks: attendanceState[student.id]?.remarks || '',
      };
    });
    setAttendanceState(newState);
  };

  const handleSave = async () => {
    setIsSaving(true);

    // Create attendance records
    const newRecords: AttendanceRecord[] = Object.entries(attendanceState).map(
      ([studentId, data]) => ({
        id: `record-${sessionId}-${studentId}-${Date.now()}`,
        sessionId,
        studentId,
        status: data.status,
        remarks: data.remarks || undefined,
        markedAt: new Date().toISOString(),
        markedBy: user.id,
      })
    );

    // Save records
    addRecords(newRecords);

    // Update session status
    updateSession(sessionId, { status: 'COMPLETED' });

    // Show success message
    setShowSuccess(true);
    setIsSaving(false);

    // Redirect after delay
    setTimeout(() => {
      router.push('/attendance');
    }, 1500);
  };

  return (
    <Container fluid>
      {showSuccess && (
        <Alert variant="success" onClose={() => setShowSuccess(false)} dismissible>
          <i className="bi bi-check-circle me-2"></i>
          Attendance saved successfully!
        </Alert>
      )}

      <Card className="mb-4">
        <Card.Header>
          <Row className="align-items-center">
            <Col md={8}>
              <h4 className="mb-0">Mark Attendance</h4>
            </Col>
            <Col md={4} className="text-end">
              <Button variant="outline-secondary" onClick={() => router.push('/attendance')}>
                <i className="bi bi-arrow-left me-2"></i>
                Back to Sessions
              </Button>
            </Col>
          </Row>
        </Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={3}>
              <strong>Subject:</strong> {subject?.name || 'N/A'}
            </Col>
            <Col md={3}>
              <strong>Division:</strong> {division?.name || 'N/A'}
            </Col>
            <Col md={3}>
              <strong>Date:</strong> {formatDate(session.date)}
            </Col>
            <Col md={3}>
              <strong>Lecture:</strong> {session.lectureNumber}
            </Col>
          </Row>
          <Row className="mb-3">
            <Col md={3}>
              <strong>Time:</strong> {formatTime(session.startTime)} - {formatTime(session.endTime)}
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Card>
        <Card.Header className="d-flex justify-content-between align-items-center">
          <span>Student List ({divisionStudents.length})</span>
          <div className="btn-group">
            <Button size="sm" variant="outline-success" onClick={() => handleMarkAll('PRESENT')}>
              <i className="bi bi-check-all me-1"></i>
              Mark All Present
            </Button>
            <Button size="sm" variant="outline-danger" onClick={() => handleMarkAll('ABSENT')}>
              <i className="bi bi-x-all me-1"></i>
              Mark All Absent
            </Button>
          </div>
        </Card.Header>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead>
                <tr>
                  <th style={{ width: 80 }}>Roll No</th>
                  <th>Student Name</th>
                  <th style={{ width: 280 }}>Status</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {divisionStudents.map((student) => {
                  const currentState = attendanceState[student.id] || {
                    status: 'PRESENT' as AttendanceStatus,
                    remarks: '',
                  };

                  return (
                    <tr key={student.id}>
                      <td>{student.rollNumber}</td>
                      <td>
                        <strong>{`${student.firstName} ${student.lastName}`}</strong>
                      </td>
                      <td>
                        <div className="attendance-toggle">
                          <button
                            className={`attendance-btn present ${
                              currentState.status === 'PRESENT' ? 'active' : ''
                            }`}
                            onClick={() => handleStatusChange(student.id, 'PRESENT')}
                          >
                            <i className="bi bi-check-circle me-1"></i>
                            Present
                          </button>
                          <button
                            className={`attendance-btn absent ${
                              currentState.status === 'ABSENT' ? 'active' : ''
                            }`}
                            onClick={() => handleStatusChange(student.id, 'ABSENT')}
                          >
                            <i className="bi bi-x-circle me-1"></i>
                            Absent
                          </button>
                          <button
                            className={`attendance-btn late ${
                              currentState.status === 'LATE' ? 'active' : ''
                            }`}
                            onClick={() => handleStatusChange(student.id, 'LATE')}
                          >
                            <i className="bi bi-clock me-1"></i>
                            Late
                          </button>
                        </div>
                      </td>
                      <td>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          placeholder="Optional remarks"
                          value={currentState.remarks}
                          onChange={(e) => handleRemarksChange(student.id, e.target.value)}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </div>
        </Card.Body>
        <Card.Footer className="d-flex justify-content-between align-items-center">
          <div>
            <Badge bg="success" className="me-2">
              {Object.values(attendanceState).filter((s) => s.status === 'PRESENT').length} Present
            </Badge>
            <Badge bg="danger">
              {Object.values(attendanceState).filter((s) => s.status === 'ABSENT').length} Absent
            </Badge>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Saving...
              </>
            ) : (
              <>
                <i className="bi bi-save me-2"></i>
                Save Attendance
              </>
            )}
          </Button>
        </Card.Footer>
      </Card>
    </Container>
  );
}
