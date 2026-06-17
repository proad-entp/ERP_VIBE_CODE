'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { changePasswordSchema } from '@/lib/validators';
import { useState } from 'react';
import { getInitials } from '@/lib/utils';
import { ChangePasswordFormValues } from '@/types';

export default function ProfilePage() {
  const { user } = useAuth();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordFormValues>({
    resolver: yupResolver(changePasswordSchema),
  });

  const onSubmit = async (data: ChangePasswordFormValues) => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setShowSuccess(true);
    reset();

    setTimeout(() => setShowSuccess(false), 3000);
  };

  if (!user) return null;

  return (
    <Container fluid>
      <div className="mb-4">
        <h2>My Profile</h2>
        <p className="text-muted">View and manage your account settings</p>
      </div>

      <Row className="g-4">
        <Col md={4}>
          <Card>
            <Card.Body className="text-center">
              <div
                className="user-avatar mx-auto mb-3"
                style={{ width: 120, height: 120, fontSize: '2.5rem' }}
              >
                {getInitials(user.firstName, user.lastName)}
              </div>
              <h4>{`${user.firstName} ${user.lastName}`}</h4>
              <p className="text-muted">{user.role.replace('_', ' ')}</p>
              <hr />
              <div className="text-start small">
                <p className="mb-2">
                  <strong>Email:</strong>
                  <br />
                  {user.email}
                </p>
                <p className="mb-2">
                  <strong>Phone:</strong>
                  <br />
                  {user.phone}
                </p>
                <p className="mb-0">
                  <strong>Department:</strong>
                  <br />
                  {user.departmentId ? 'Computer Science' : 'N/A'}
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="mb-4">
            <Card.Header>
              <i className="bi bi-shield-lock me-2"></i>
              Change Password
            </Card.Header>
            <Card.Body>
              {showSuccess && (
                <Alert variant="success" onClose={() => setShowSuccess(false)} dismissible>
                  Password changed successfully!
                </Alert>
              )}

              <Form onSubmit={handleSubmit(onSubmit)}>
                <Form.Group className="mb-3" controlId="currentPassword">
                  <Form.Label>Current Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter current password"
                    {...register('currentPassword')}
                    isInvalid={!!errors.currentPassword}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.currentPassword?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="newPassword">
                  <Form.Label>New Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter new password"
                    {...register('newPassword')}
                    isInvalid={!!errors.newPassword}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.newPassword?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4" controlId="confirmPassword">
                  <Form.Label>Confirm New Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Confirm new password"
                    {...register('confirmPassword')}
                    isInvalid={!!errors.confirmPassword}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.confirmPassword?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" variant="primary" disabled={isSaving}>
                  {isSaving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Saving...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-lg me-2"></i>
                      Update Password
                    </>
                  )}
                </Button>
              </Form>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>
              <i className="bi bi-info-circle me-2"></i>
              Account Information
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <p className="mb-1 text-muted small">Account Created</p>
                  <p className="mb-3">{new Date(user.createdAt).toLocaleDateString('en-IN')}</p>
                </Col>
                <Col md={6}>
                  <p className="mb-1 text-muted small">Account Status</p>
                  <p className="mb-3">
                    <Badge bg={user.isActive ? 'success' : 'danger'}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </p>
                </Col>
              </Row>
              <Alert variant="info" className="mb-0">
                <i className="bi bi-info-circle me-2"></i>
                This is a demo application. Profile editing features are limited in this version.
              </Alert>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
