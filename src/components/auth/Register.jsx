import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { FaGoogle, FaGithub, FaEnvelope } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    full_name: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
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
      const result = await register(formData);
      
      if (result.success) {
        toast.success('Registration successful! Please login.');
        navigate('/login', { replace: true });
      } else {
        setError(result.error);
        toast.error(result.error);
        setLoading(false);
      }
    } catch (err) {
      setError('An unexpected error occurred');
      toast.error('Registration failed');
      setLoading(false);
    }
  };

  // ✅ Social signup handlers
  const handleGoogleSignup = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/oauth/google/login`;
  };

  const handleGithubSignup = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/oauth/github/login`;
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-4">
        <Card className="shadow-sm">
          <Card.Body className="p-4">
            <h2 className="text-center mb-4">Register</h2>
            
            {error && <Alert variant="danger">{error}</Alert>}

            {/* ✅ Social Signup Buttons */}
            <div className="d-grid gap-2 mb-3">
              <Button 
                variant="outline-danger" 
                onClick={handleGoogleSignup}
                className="d-flex align-items-center justify-content-center"
              >
                <FaGoogle className="me-2" /> Sign up with Google
              </Button>
              <Button 
                variant="outline-dark" 
                onClick={handleGithubSignup}
                className="d-flex align-items-center justify-content-center"
              >
                <FaGithub className="me-2" /> Sign up with GitHub
              </Button>
            </div>

            {/* ✅ Divider */}
            <div className="d-flex align-items-center my-3">
              <hr className="flex-grow-1" />
              <span className="mx-2 text-muted">OR</span>
              <hr className="flex-grow-1" />
            </div>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoFocus
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Full Name (Optional)</Form.Label>
                <Form.Control
                  type="text"
                  name="full_name"
                  placeholder="Enter your full name"
                  value={formData.full_name}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter password (min 8 characters)"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <Form.Text className="text-muted">
                  Password must be at least 8 characters with uppercase and number
                </Form.Text>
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
                    Registering...
                  </>
                ) : (
                  <>
                    <FaEnvelope className="me-2" /> Register with Email
                  </>
                )}
              </Button>
            </Form>

            <div className="text-center mt-3">
              <p className="mb-0">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default Register;