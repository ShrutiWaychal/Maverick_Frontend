// src/services/BeneficiaryService.js
import http from "../http-common";

class BeneficiaryService {
  // ---------------- Create ----------------
  addBeneficiary(beneficiary) {
    return http.post(`/beneficiaries/add`, beneficiary);
  }

  // ---------------- Read ----------------
  getBeneficiariesByUserId(userId) {
    return http.get(`/beneficiaries/getAllByUser/${userId}`);
  }

  getBeneficiaryByAccountNumber(accountNumber) {
    return http.get(`/beneficiaries/getByAccount/${accountNumber}`);
  }

  // ---------------- Update ----------------
  updateBeneficiary(beneficiaryId, beneficiary) {
    return http.put(`/beneficiaries/update/${beneficiaryId}`, beneficiary);
  }

  // ---------------- Delete ----------------
  deleteBeneficiary(beneficiaryId) {
    return http.delete(`/beneficiaries/delete/${beneficiaryId}`);
  }
}

export default new BeneficiaryService();
