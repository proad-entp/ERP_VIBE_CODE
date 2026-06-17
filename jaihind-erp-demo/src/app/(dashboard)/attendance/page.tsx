'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import { useData } from '@/context/DataContext';
import { subjects, divisions } from '@/lib/mockData';
import { formatDate, formatTime, getStatusVariant } from '@/lib/utils';

export default function AttendancePage() {
  const { user } = useAuth();
  const router = useRouter();
  const { sessions } = useData();

  if (!user) return null;

  // Filter sessions for this teacher
  const teacherSessions = sessions.filter((s) => s.teacherId === user.id);

  // Group by date
  const sessionsByDate = teacherSessions.reduce((acc, session) => {
    if (!acc[session.date]) {
      acc[session.date] = [];
    }
    acc[session.date].push(session);
    return acc;
  }, {} as Record<string, typeof sessions>);

  const sortedDates = Object.keys(sessionsByDate).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  return (
    <Container fluid>
      <div className="mb-4">
        <h2>Attendance Sessions</h2>
        <p className="text-muted">Manage and mark attendance for your classes</p>
      </div>

      {sortedDates.length > 0 ? (
        sortedDates.map((date) => (
          <Card key={date} className="mb-4">
            <Card.Header>
              <h5 className="mb-0">{formatDate(date)}</h5>
            </Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                {sessionsByDate[date].map((session) => {
                  const subject = subjects.find((s) => s.id === session.subjectId);
                  const division = divisions.find((d) => d.id === session.divisionId);

                  return (
                    <ListGroup.Item
                      key={session.id}
                      className={`session-card ${session.status.toLowerCase()} p-3 cursor-pointer`}
                      onClick={() => router.push(`/attendance/${session.id}`)}
                      style={{ cursor: 'pointer' }}
                    >
                      <Row className="align-items-center">
                        <Col md={6}>
                          <div className="d-flex align-items-center gap-3">
                            <div
                              className="rounded-circle d-flex align-items-center justify-content-center"
                              style={{
                                width: 50,
                                height: 50,
                                background: session.status === 'COMPLETED' ? '#d1e7dd' : '#fff3cd',
                                color: session.status === 'COMPLETED' ? '#0f5132' : '#664d03',
                              }}
                            >
                              <i className="bi bi-book fs-5"></i>
                            </div>
                            <div>
                              <h6 className="mb-1">{subject?.name || 'Unknown Subject'}</h6>
                              <p className="text-muted small mb-0">
                                Division {division?.name || 'N/A'} | Lecture {session.lectureNumber}
                              </p>
                            </div>
                          </div>
                        </Col>
                        <Col md={3} className="text-muted small">
                          <div>
                            <i className="bi bi-clock me-1"></i>
                            {formatTime(session.startTime)} - {formatTime(session.endTime)}
                          </div>
                        </Col>
                        <Col md={3} className="text-end">
                          <Badge bg={getStatusVariant(session.status)}>{session.status}</Badge>
                          {session.status === 'PENDING' && (
                            <div className="mt-2">
                              <Button size="sm" variant="outline-primary">
                                Mark Attendance
                              </Button>
                            </div>
                          )}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  );
                })}
              </ListGroup>
            </Card.Body>
          </Card>
        ))
      ) : (
        <Card>
          <Card.Body>
            <div className="empty-state">
              <i className="bi bi-calendar-x"></i>
              <h5>No sessions found</h5>
              <p>You have no scheduled classes</p>
            </div>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}
