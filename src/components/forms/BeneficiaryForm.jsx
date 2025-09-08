// src/components/forms/BeneficiaryForm.jsx

import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';

export default function BeneficiaryForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    setFormData(initialData || {
      name: '',
      accountNumber: '',
      bankName: '',
      ifscCode: '',
      branchName: ''
    });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isEditMode = initialData != null;

  return (
    <Modal show onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>{isEditMode ? 'Edit Beneficiary' : 'Add New Beneficiary'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Beneficiary Name</Form.Label>
            <Form.Control type="text" name="name" value={formData.name || ''} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Account Number</Form.Label>
            <Form.Control type="text" name="accountNumber" value={formData.accountNumber || ''} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Bank Name</Form.Label>
            <Form.Control type="text" name="bankName" value={formData.bankName || ''} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>IFSC Code</Form.Label>
            <Form.Control type="text" name="ifscCode" value={formData.ifscCode || ''} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Branch Name</Form.Label>
            <Form.Control type="text" name="branchName" value={formData.branchName || ''} onChange={handleChange} required /> {/* Fixed name attribute */}
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>
          {isEditMode ? 'Save Changes' : 'Add Beneficiary'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}