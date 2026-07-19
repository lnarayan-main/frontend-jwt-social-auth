import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Card, Row, Col, Badge, Button, Alert, 
  ListGroup, Spinner, ProgressBar 
} from 'react-bootstrap';
import { 
  FaUserCircle, FaEnvelope, FaCalendar, FaCheck, 
  FaGithub, FaGoogle, FaChartLine, FaCog, 
  FaShieldAlt, FaClock, FaArrowRight 
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    loginCount: 0,
    lastLogin: null,
    accountAge: '0 days',
  });

  useEffect(() => {
    // Simulate loading stats (you can replace with actual API calls)
    setTimeout(() => {
      if (user) {
        // Calculate account age
        const createdDate = new Date(user.created_at);
        const now = new Date();
        const diffTime = Math.abs(now - createdDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        setStats({
          loginCount: Math.floor(Math.random() * 50) + 1, // Mock data
          lastLogin: new Date().toLocaleString(),
          accountAge: `${diffDays} days`,
        });
      }
      setLoading(false);
    }, 500);
  }, [user]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Welcome Banner */}
      <Card className="bg-primary text-white mb-4 shadow">
        <Card.Body className="p-4">
          <Row className="align-items-center">
            <Col md={8}>
              <h2 className="mb-1">
                Welcome back, {user?.full_name || user?.username}! 👋
              </h2>
              <p className="mb-0 opacity-75">
                Here's what's happening with your account today
              </p>
            </Col>
            <Col md={4} className="text-md-end">
              <Button 
                variant="light" 
                as={Link} 
                to="/profile"
                className="me-2"
              >
                <FaUserCircle className="me-1" /> View Profile
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <FaShieldAlt size={30} className="text-primary mb-2" />
              <h5>Account Status</h5>
              <Badge bg={user?.is_active ? 'success' : 'danger'}>
                {user?.is_active ? 'Active' : 'Inactive'}
              </Badge>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <FaClock size={30} className="text-info mb-2" />
              <h5>Account Age</h5>
              <h6 className="text-muted">{stats.accountAge}</h6>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <FaChartLine size={30} className="text-success mb-2" />
              <h5>Login Count</h5>
              <h6 className="text-muted">{stats.loginCount} times</h6>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <FaCalendar size={30} className="text-warning mb-2" />
              <h5>Last Login</h5>
              <small className="text-muted">{stats.lastLogin}</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Main Content */}
      <Row>
        {/* User Info Card */}
        <Col lg={6} className="mb-4">
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-white">
              <h5 className="mb-0">
                <FaUserCircle className="me-2" /> Account Details
              </h5>
            </Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
                  <span><strong>Username</strong></span>
                  <span className="text-muted">{user?.username}</span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
                  <span><strong>Email</strong></span>
                  <span className="text-muted">
                    {user?.email} 
                    {user?.email_verified && (
                      <Badge bg="success" className="ms-2">
                        <FaCheck size={10} className="me-1" /> Verified
                      </Badge>
                    )}
                  </span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
                  <span><strong>Full Name</strong></span>
                  <span className="text-muted">
                    {user?.full_name || 'Not provided'}
                  </span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
                  <span><strong>Authentication Method</strong></span>
                  <span className="text-muted">
                    {user?.provider ? (
                      <Badge bg="info">
                        {user.provider === 'google' ? <FaGoogle className="me-1" /> : <FaGithub className="me-1" />}
                        {user.provider.charAt(0).toUpperCase() + user.provider.slice(1)}
                      </Badge>
                    ) : (
                      <Badge bg="secondary">Local</Badge>
                    )}
                  </span>
                </ListGroup.Item>
                <ListGroup.Item className="d-flex justify-content-between align-items-center px-0">
                  <span><strong>Joined</strong></span>
                  <span className="text-muted">
                    {new Date(user?.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </ListGroup.Item>
              </ListGroup>

              <div className="mt-3">
                <Button 
                  as={Link} 
                  to="/profile" 
                  variant="outline-primary" 
                  size="sm"
                >
                  Edit Profile <FaArrowRight className="ms-1" />
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Quick Actions & Security */}
        <Col lg={6} className="mb-4">
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-white">
              <h5 className="mb-0">
                <FaCog className="me-2" /> Quick Actions
              </h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col sm={6} className="mb-3">
                  <Button 
                    variant="outline-primary" 
                    className="w-100 text-start p-3"
                    as={Link}
                    to="/profile"
                  >
                    <FaUserCircle className="me-2" />
                    <div>
                      <div className="fw-bold">Edit Profile</div>
                      <small className="text-muted">Update your information</small>
                    </div>
                  </Button>
                </Col>

                <Col sm={6} className="mb-3">
                  <Button 
                    variant="outline-secondary" 
                    className="w-100 text-start p-3"
                    as={Link}
                    to="/settings"
                  >
                    <FaCog className="me-2" />
                    <div>
                      <div className="fw-bold">Settings</div>
                      <small className="text-muted">Manage preferences</small>
                    </div>
                  </Button>
                </Col>

                <Col sm={6} className="mb-3">
                  <Button 
                    variant="outline-info" 
                    className="w-100 text-start p-3"
                    as={Link}
                    to="/security"
                  >
                    <FaShieldAlt className="me-2" />
                    <div>
                      <div className="fw-bold">Security</div>
                      <small className="text-muted">Password & 2FA</small>
                    </div>
                  </Button>
                </Col>

                <Col sm={6} className="mb-3">
                  <Button 
                    variant="outline-danger" 
                    className="w-100 text-start p-3"
                    onClick={async () => {
                      if (window.confirm('Are you sure you want to logout?')) {
                        await logout();
                        toast.info('Logged out successfully');
                      }
                    }}
                  >
                    <FaUserCircle className="me-2" />
                    <div>
                      <div className="fw-bold">Logout</div>
                      <small className="text-muted">Sign out of your account</small>
                    </div>
                  </Button>
                </Col>
              </Row>

              {/* Security Status */}
              <Alert variant="info" className="mt-2 mb-0">
                <FaShieldAlt className="me-2" />
                <strong>Security Tip:</strong> Consider enabling 2FA for enhanced security.
              </Alert>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Activity Section - Optional */}
      <Card className="shadow-sm">
        <Card.Header className="bg-white">
          <h5 className="mb-0">Recent Activity</h5>
        </Card.Header>
        <Card.Body>
          <p className="text-muted text-center py-3">
            Your recent activities will appear here.
          </p>
          {/* You can add a list of recent activities here */}
        </Card.Body>
      </Card>
    </div>
  );
};

export default Dashboard;