import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';

export default function BranchForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    setFormData(initialData || {
      ifscCode: '',
      bankName: '',
      branchName: '',
      branchAddress: ''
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
    <Modal show onHide={onCancel} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{isEditMode ? 'Edit Branch' : 'Add New Branch'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>IFSC Code</Form.Label>
                <Form.Control 
                  type="text" 
                  name="ifscCode" 
                  value={formData.ifscCode || ''} 
                  onChange={handleChange} 
                  required 
                  disabled={isEditMode} // IFSC code cannot be changed when editing
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Bank Name</Form.Label>
                <Form.Control type="text" name="bankName" value={formData.bankName || ''} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Branch Name</Form.Label>
                <Form.Control type="text" name="branchName" value={formData.branchName || ''} onChange={handleChange} required />
              </Form.Group>
            </Col>
             <Col md={6}>
               <Form.Group className="mb-3">
                <Form.Label>Branch Address</Form.Label>
                <Form.Control type="text" name="branchAddress" value={formData.branchAddress || ''} onChange={handleChange} required />
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {isEditMode ? 'Save Changes' : 'Create Branch'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
