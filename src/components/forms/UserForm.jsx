
import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';

// 1. We add the 'restrictToCustomer' prop here
export default function UserForm({ initialData, onSubmit, onCancel, restrictToCustomer = false }) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    // Default role is now correctly uppercase
    const defaultData = {
      username: '', email: '', password: '', role: 'CUSTOMER', status: 'Active',
      gender: '', contactNumber: '', address: '', aadharNumber: '', panNumber: '', dob: ''
    };
    setFormData(initialData || defaultData);
  }, [initialData, restrictToCustomer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This ensures an employee can only submit a CUSTOMER role
    const finalData = restrictToCustomer ? { ...formData, role: 'CUSTOMER' } : formData;
    onSubmit(finalData);
  };

  const isEditMode = initialData != null;
  const modalTitle = isEditMode ? `Edit User: ${initialData.username}` : (restrictToCustomer ? 'Add New Customer' : 'Add New User');

  return (
    <Modal show onHide={onCancel} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{modalTitle}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            {/* Column 1 */}
            <Col md={6}>
              <Form.Group className="mb-3"><Form.Label>Username</Form.Label><Form.Control type="text" name="username" value={formData.username || ''} onChange={handleChange} required /></Form.Group>
              <Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" name="email" value={formData.email || ''} onChange={handleChange} required /></Form.Group>
              {!isEditMode && <Form.Group className="mb-3"><Form.Label>Password</Form.Label><Form.Control type="password" name="password" value={formData.password || ''} onChange={handleChange} required={!isEditMode} /></Form.Group>}
              <Form.Group className="mb-3"><Form.Label>Date of Birth</Form.Label><Form.Control type="date" name="dob" value={formData.dob || ''} onChange={handleChange} required /></Form.Group>
              <Form.Group className="mb-3"><Form.Label>Gender</Form.Label><Form.Select name="gender" value={formData.gender || ''} onChange={handleChange} required><option value="">Select...</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option></Form.Select></Form.Group>
              <Form.Group className="mb-3"><Form.Label>Address</Form.Label><Form.Control as="textarea" rows={2} name="address" value={formData.address || ''} onChange={handleChange} required /></Form.Group>
            </Col>

            {/* Column 2 */}
            <Col md={6}>
              <Form.Group className="mb-3"><Form.Label>Contact Number (10 digits)</Form.Label><Form.Control type="text" name="contactNumber" value={formData.contactNumber || ''} onChange={handleChange} required /></Form.Group>
              <Form.Group className="mb-3"><Form.Label>Aadhar Number (12 digits)</Form.Label><Form.Control type="text" name="aadharNumber" value={formData.aadharNumber || ''} onChange={handleChange} required /></Form.Group>
              <Form.Group className="mb-3"><Form.Label>PAN Number</Form.Label><Form.Control type="text" name="panNumber" value={formData.panNumber || ''} onChange={handleChange} required /></Form.Group>
              
              {/* 2. This Role dropdown is now hidden if 'restrictToCustomer' is true */}
              {!restrictToCustomer && (
                <Form.Group className="mb-3">
                  <Form.Label>Role</Form.Label>
                  {/* 3. The values are now UPPERCASE to match the backend */}
                  <Form.Select name="role" value={formData.role || 'CUSTOMER'} onChange={handleChange}>
                    <option value="CUSTOMER">Customer</option>
                    <option value="EMPLOYEE">Employee</option>
                    <option value="ADMIN">Admin</option>
                  </Form.Select>
                </Form.Group>
              )}
              
              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select name="status" value={formData.status || 'Active'} onChange={handleChange}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>{isEditMode ? 'Save Changes' : 'Create User'}</Button>
      </Modal.Footer>
    </Modal>
  );
}