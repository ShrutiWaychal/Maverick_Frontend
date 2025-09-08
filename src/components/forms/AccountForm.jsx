import React, { useState } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';

export default function AccountForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    accountNumber: '',
    accountType: 'Savings',
    balance: '0',
    status: 'Active',
    userId: '',
    ifscCode: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ensure balance and userId are sent as numbers
    const finalData = {
      ...formData,
      balance: parseFloat(formData.balance),
      userId: parseInt(formData.userId)
    };
    onSubmit(finalData);
  };

  return (
    <Modal show onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add New Account</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Account Number</Form.Label>
                <Form.Control type="text" name="accountNumber" value={formData.accountNumber} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>User ID</Form.Label>
                <Form.Control type="number" name="userId" value={formData.userId} onChange={handleChange} placeholder="Enter customer's user ID" required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Account Type</Form.Label>
                <Form.Select name="accountType" value={formData.accountType} onChange={handleChange}>
                  <option value="Savings">Savings</option>
                  <option value="Current">Current</option>
                  <option value="Business">Business</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Initial Balance (₹)</Form.Label>
                <Form.Control type="number" step="0.01" name="balance" value={formData.balance} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>IFSC Code</Form.Label>
                <Form.Control type="text" name="ifscCode" value={formData.ifscCode} onChange={handleChange} placeholder="Enter branch IFSC" required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select name="status" value={formData.status} onChange={handleChange}>
                  <option value="Active">Active</option>
                  <option value="Closed">Closed</option>
                  <option value="Frozen">Frozen</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>Create Account</Button>
      </Modal.Footer>
    </Modal>
  );
}
