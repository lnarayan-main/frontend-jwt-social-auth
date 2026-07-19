import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Spinner, Alert, Container } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const OAuthCallback = () => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { checkAuth } = useAuth();

  useEffect(() => {
    const handleOAuthCallback = async () => {
      try {
        // Get tokens from URL query parameters
        const params = new URLSearchParams(location.search);
        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');
        const errorMsg = params.get('error');

        if (errorMsg) {
          setError(decodeURIComponent(errorMsg));
          setLoading(false);
          return;
        }

        if (accessToken && refreshToken) {
          // Store tokens
          localStorage.setItem('access_token', accessToken);
          localStorage.setItem('refresh_token', refreshToken);
          
          // ✅ Check auth and get user data
          await checkAuth();
          
          toast.success('Social login successful!');
          navigate('/dashboard', { replace: true });
        } else {
          setError('No tokens received from OAuth provider');
          setLoading(false);
        }
      } catch (err) {
        setError('Failed to complete social login');
        toast.error('Social login failed');
        setLoading(false);
      }
    };

    handleOAuthCallback();
  }, [location, navigate, checkAuth]);

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Authentication Failed</Alert.Heading>
          <p>{error}</p>
          <hr />
          <p className="mb-0">
            <a href="/login" className="alert-link">Return to Login</a>
          </p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="text-center mt-5">
      <Spinner animation="border" variant="primary" size="lg" />
      <h4 className="mt-3">Completing Social Login...</h4>
      <p className="text-muted">Please wait while we verify your account</p>
    </Container>
  );
};

export default OAuthCallback;