'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '@/lib/validators';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import { LoginFormValues } from '@/types';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);

    try {
      const success = await login(data);
      if (success) {
        router.push('/');
      } else {
        setError('Invalid email or password. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Demo credentials for quick testing
  const demoCredentials = [
    { role: 'Teacher', email: 'sharma@jaihind.edu', password: 'password123' },
    { role: 'Student', email: 'rahul.verma@jaihind.edu', password: 'password123' },
    { role: 'Principal', email: 'principal@jaihind.edu', password: 'password123' },
  ];

  return (
    <div className="login-container">
      <Card className="login-card">
        <div className="login-logo">
          <h1>🎓 JaiHind ERP</h1>
          <p>College Management System</p>
        </div>

        {error && (
          <Alert variant="danger" onClose={() => setError(null)} dismissible>
            {error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              {...register('email')}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-4" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              {...register('password')}
              isInvalid={!!errors.password}
            />
            <Form.Control.Feedback type="invalid">
              {errors.password?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Button
            type="submit"
            variant="primary"
            className="w-100 mb-3"
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </Button>
        </Form>

        <hr className="my-4" />

        <div className="text-center">
          <p className="text-muted small mb-2">Demo Credentials:</p>
          <div className="d-grid gap-2">
            {demoCredentials.map((cred) => (
              <button
                key={cred.role}
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={() => {
                  (document.getElementById('email') as HTMLInputElement).value = cred.email;
                  (document.getElementById('password') as HTMLInputElement).value = cred.password;
                }}
              >
                Login as {cred.role}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
