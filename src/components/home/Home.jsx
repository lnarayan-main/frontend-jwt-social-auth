import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Card, Row, Col, Container } from 'react-bootstrap';
import { FaGoogle, FaGithub } from 'react-icons/fa';

const Home = () => {
  const { user, isAuthenticated } = useAuth();

  const handleGoogleLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/oauth/google/login`;
  };

  const handleGithubLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/oauth/github/login`;
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="text-center shadow-sm border-0">
            <Card.Body className="py-5">
              <h1 className="display-4 mb-4">Welcome to MyApp 🚀</h1>
              <p className="lead mb-4">
                {isAuthenticated 
                  ? `Hello, ${user?.full_name || user?.username}! 👋` 
                  : 'Please login or register to continue'}
              </p>
              
              {isAuthenticated ? (
                <Button 
                  variant="primary" 
                  size="lg" 
                  as={Link} 
                  to="/dashboard"
                >
                  Go to Dashboard →
                </Button>
              ) : (
                <div>
                  <div className="d-grid gap-2 d-md-block">
                    <Button 
                      variant="primary" 
                      size="lg" 
                      className="me-2 mb-2" 
                      as={Link} 
                      to="/login"
                    >
                      Login
                    </Button>
                    <Button 
                      variant="outline-primary" 
                      size="lg" 
                      className="me-2 mb-2" 
                      as={Link} 
                      to="/register"
                    >
                      Register
                    </Button>
                  </div>
                  
                  {/* ✅ Social Login Buttons */}
                  <div className="mt-3">
                    <p className="text-muted">Or continue with</p>
                    <Button 
                      variant="outline-danger" 
                      size="lg" 
                      className="me-2"
                      onClick={handleGoogleLogin}
                    >
                      <FaGoogle className="me-2" /> Google
                    </Button>
                    <Button 
                      variant="outline-dark" 
                      size="lg"
                      onClick={handleGithubLogin}
                    >
                      <FaGithub className="me-2" /> GitHub
                    </Button>
                  </div>
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Feature Cards */}
          <Row className="mt-4">
            <Col md={4} className="mb-3">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body>
                  <h3>🔒</h3>
                  <h5>Secure Auth</h5>
                  <p className="text-muted small">
                    JWT-based authentication with refresh tokens
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body>
                  <h3>⚡</h3>
                  <h5>Fast & Modern</h5>
                  <p className="text-muted small">
                    Built with FastAPI backend and React frontend
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body>
                  <h3>🌐</h3>
                  <h5>Social Login</h5>
                  <p className="text-muted small">
                    Google & GitHub OAuth integration
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;