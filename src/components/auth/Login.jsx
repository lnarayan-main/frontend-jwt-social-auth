import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { FaGoogle, FaGithub, FaEnvelope } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(formData);
      
      if (result.success) {
        toast.success('Login successful!');
        navigate('/dashboard', { replace: true });
      } else {
        setError(result.error);
        toast.error(result.error);
        setLoading(false);
      }
    } catch (err) {
      setError('An unexpected error occurred');
      toast.error('Login failed');
      setLoading(false);
    }
  };

  // ✅ Social login handlers
  const handleGoogleLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/oauth/google/login`;
  };

  const handleGithubLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/oauth/github/login`;
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-4">
        <Card className="shadow-sm">
          <Card.Body className="p-4">
            <h2 className="text-center mb-4">Login</h2>
            
            {error && <Alert variant="danger">{error}</Alert>}

            {/* ✅ Social Login Buttons */}
            <div className="d-grid gap-2 mb-3">
              <Button 
                variant="outline-danger" 
                onClick={handleGoogleLogin}
                className="d-flex align-items-center justify-content-center"
              >
                <FaGoogle className="me-2" /> Continue with Google
              </Button>
              <Button 
                variant="outline-dark" 
                onClick={handleGithubLogin}
                className="d-flex align-items-center justify-content-center"
              >
                <FaGithub className="me-2" /> Continue with GitHub
              </Button>
            </div>

             <div className="d-flex align-items-center my-3">
              <hr className="flex-grow-1" />
              <span className="mx-2 text-muted">OR</span>
              <hr className="flex-grow-1" />
            </div>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Username or Email</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  placeholder="Enter username or email"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  autoFocus
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button
                variant="primary"
                type="submit"
                className="w-100"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Logging in...
                  </>
                ) : (
                  <>
                    <FaEnvelope className="me-2" /> Login with Email
                  </>
                )}
              </Button>
            </Form>

            <div className="text-center mt-3">
              <p className="mb-0">
                Don't have an account? <Link to="/register">Register</Link>
              </p>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default Login;