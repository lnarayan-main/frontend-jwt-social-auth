import React from 'react';
import { Card, Row, Col, Badge } from 'react-bootstrap';
import { FaUserCircle, FaEnvelope, FaCalendar, FaCheck } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <Row className="justify-content-center">
      <Col md={8}>
        <Card className="shadow-sm">
          <Card.Body className="p-4">
            <div className="text-center mb-4">
              <FaUserCircle size={80} className="text-secondary" />
              <h2 className="mt-2">{user.full_name || user.username}</h2>
              <Badge bg="success" className="mt-1">
                {user.is_active ? 'Active' : 'Inactive'}
              </Badge>
            </div>

            <hr />

            <div className="mb-3">
              <strong><FaEnvelope className="me-2" /> Email:</strong>
              <span className="ms-2">{user.email}</span>
            </div>

            <div className="mb-3">
              <strong><FaCheck className="me-2" /> Username:</strong>
              <span className="ms-2">{user.username}</span>
            </div>

            {user.created_at && (
              <div className="mb-3">
                <strong><FaCalendar className="me-2" /> Joined:</strong>
                <span className="ms-2">
                  {new Date(user.created_at).toLocaleDateString()}
                </span>
              </div>
            )}

            {user.provider && (
              <div className="mb-3">
                <strong>Connected with:</strong>
                <Badge bg="info" className="ms-2">
                  {user.provider}
                </Badge>
              </div>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Profile;