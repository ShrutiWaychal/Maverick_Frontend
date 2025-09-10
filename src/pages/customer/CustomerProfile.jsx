// src/pages/customer/CustomerProfile.jsx
import React, { useState, useEffect } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/layout/PageHeader';
import { Form, Button, Row, Col, Alert, Spinner } from 'react-bootstrap';
import UserService from '../../services/UserService';
import { useNavigate } from 'react-router-dom';
import SpinnerOverlay from '../../components/widgets/SpinnerOverlay'; // Add this line

export default function CustomerProfile() {
  const [formData, setFormData] = useState({
    gender: '', contactNumber: '', address: '',
    aadharNumber: '', panNumber: '', dob: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const profileRes = await UserService.getLoggedInUserProfile();
      setFormData(profileRes.data);
      setError('');
    } catch (err) {
      setError('Could not load your profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await UserService.updateMyProfile(formData);
      setSuccess('Profile updated successfully!');
      setTimeout(() => navigate('/customer/dashboard'), 2000); // Redirect after success
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <SpinnerOverlay />;
  }

  return (
    <AppLayout>
      <PageHeader title="My Profile" description="Update your personal and contact details." />
      <div className="container-fluid px-4">
        <Row className="justify-content-center">
          <Col md={8}>
            <div className="card shadow-sm">
              <div className="card-body p-4">
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name (Read-Only)</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={formData.name || formData.username.split("@")[0]} 
                        disabled 
                      />
                    </Form.Group>
                  </Col>

                    <Col md={6}><Form.Group className="mb-3"><Form.Label>Email (Read-Only)</Form.Label><Form.Control type="email" value={formData.email} disabled /></Form.Group></Col>
                    <Col md={6}><Form.Group className="mb-3"><Form.Label>Date of Birth</Form.Label><Form.Control type="date" name="dob" value={formData.dob} onChange={handleChange} required /></Form.Group></Col>
                    <Col md={6}><Form.Group className="mb-3"><Form.Label>Gender</Form.Label><Form.Select name="gender" value={formData.gender} onChange={handleChange} required><option value="">Select...</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option></Form.Select></Form.Group></Col>
                    <Col md={6}><Form.Group className="mb-3"><Form.Label>Contact Number</Form.Label><Form.Control type="text" name="contactNumber" value={formData.contactNumber} onChange={handleChange} required /></Form.Group></Col>
                    <Col md={6}><Form.Group className="mb-3"><Form.Label>Aadhar Number (Read-Only)</Form.Label><Form.Control type="text" value={formData.aadharNumber} disabled /></Form.Group></Col>
                    <Col md={6}><Form.Group className="mb-3"><Form.Label>PAN Number (Read-Only)</Form.Label><Form.Control type="text" value={formData.panNumber} disabled /></Form.Group></Col>
                    <Col md={12}><Form.Group className="mb-3"><Form.Label>Address</Form.Label><Form.Control as="textarea" rows={3} name="address" value={formData.address} onChange={handleChange} required /></Form.Group></Col>
                  </Row>
                  <Button variant="primary" type="submit" disabled={loading || success}>
                    {loading ? <Spinner size="sm" /> : 'Save Changes'}
                  </Button>
                </Form>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </AppLayout>
  );
}