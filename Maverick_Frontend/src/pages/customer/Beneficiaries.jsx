import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import BeneficiaryForm from "../../components/forms/BeneficiaryForm";
import ConfirmModal from "../../components/common/ConfirmModal";
import EmptyState from "../../components/widgets/EmptyState";
import BeneficiaryService from "../../services/BeneficiaryService";
import UserService from "../../services/UserService";
import AccountService from "../../services/AccountService"; 

export default function Beneficiaries() {
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [accounts, setAccounts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBeneficiary, setEditingBeneficiary] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingBeneficiary, setDeletingBeneficiary] = useState(null);

  const fetchBeneficiaries = useCallback(async () => {
    setLoading(true);
    try {
      const profileRes = await UserService.getMyProfile();
      const userId = profileRes.data.userId;
      const beneficiariesRes = await BeneficiaryService.getBeneficiariesByUserId(userId);
      setBeneficiaries(beneficiariesRes.data);
    } catch (err) {
      console.error("Failed to fetch beneficiaries:", err);
      setError("Could not load your beneficiaries.");
    } finally {
      setLoading(false);
    }
  }, []);

  // New useEffect to fetch accounts on component mount
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const accountsRes = await AccountService.getMyAccounts();
        setAccounts(accountsRes.data);
      } catch (err) {
        console.error("Failed to fetch accounts:", err);
        setError("Could not load your accounts.");
      }
    };
    fetchAccounts();
    fetchBeneficiaries();
  }, [fetchBeneficiaries]);

  const handleAddNew = () => {
    setEditingBeneficiary(null);
    setIsModalOpen(true);
  };

  const handleEdit = (beneficiary) => {
    setEditingBeneficiary(beneficiary);
    setIsModalOpen(true);
  };

  const promptForDelete = (beneficiary) => {
    setDeletingBeneficiary(beneficiary);
    setIsDeleteModalOpen(true);
  };

  const handleSave = async (formData) => {
    setLoading(true);
    try {
      if (editingBeneficiary) {
        await BeneficiaryService.updateBeneficiary(editingBeneficiary.beneficiaryId, formData);
      } else {
        const profileRes = await UserService.getMyProfile();
        const userId = profileRes.data.userId;
        const newBeneficiaryData = {
          ...formData,
          userId: userId,
          accountId: formData.accountId, // Ensure accountId is included
        };
        await BeneficiaryService.addBeneficiary(newBeneficiaryData);
      }
      setIsModalOpen(false);
      fetchBeneficiaries();
    } catch (err) {
      console.error("Failed to save beneficiary:", err);
      alert("Failed to save beneficiary: " + (err.response?.data?.message || "Please try again."));
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    setLoading(true);
    try {
      await BeneficiaryService.deleteBeneficiary(deletingBeneficiary.beneficiaryId);
      setIsDeleteModalOpen(false);
      fetchBeneficiaries();
    } catch (err) {
      console.error("Failed to delete beneficiary:", err);
      alert("Failed to delete beneficiary. Please try again.");
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Beneficiaries"
        description="Manage your saved payees for quick and easy transfers."
      >
        <button className="btn btn-primary" onClick={handleAddNew}>
          <i className="bi bi-plus-lg me-2"></i>Add New Beneficiary
        </button>
      </PageHeader>
      
      <div className="container-fluid px-4">
        {error && <div className="alert alert-danger">{error}</div>}
        
        <div className="row g-4">
          {beneficiaries.length > 0 ? (
            beneficiaries.map(ben => (
              <div className="col-md-6 col-lg-4" key={ben.beneficiaryId}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">{ben.name}</h5>
                    <p className="card-text mb-1"><strong className="text-muted">A/C:</strong> {ben.accountNumber}</p>
                    <p className="card-text mb-1"><strong className="text-muted">Bank:</strong> {ben.bankName}</p>
                    <p className="card-text"><strong className="text-muted">IFSC:</strong> {ben.ifscCode}</p>
                  </div>
                  <div className="card-footer bg-white d-flex justify-content-end gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(ben)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => promptForDelete(ben)}>Delete</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            !loading && <EmptyState title="No Beneficiaries Found" message="Add a beneficiary to get started with transfers."/>
          )}
        </div>
      </div>

      {isModalOpen && (
        <BeneficiaryForm
          initialData={editingBeneficiary}
          onSubmit={handleSave}
          onCancel={() => setIsModalOpen(false)}
          userAccounts={accounts} 
        />
      )}

      {isDeleteModalOpen && (
        <ConfirmModal
          show={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={confirmDelete}
          title="Confirm Deletion"
          body={`Are you sure you want to delete ${deletingBeneficiary?.name} from your beneficiaries?`}
        />
      )}
    </AppLayout>
  );
}