// src/services/LoanService.js
import http from "../http-common";

class LoanService {
  // ---------------- Create ----------------
  addLoan(loan) {
    return http.post(`/loans/add`, loan);
  }

  // ---------------- Read ----------------
  getAllLoans() {
    return http.get(`/loans/getAll`);
  }

  getLoansByStatus(status) {
    return http.get(`/loans/status/${status}`);
  }

  getLoansByType(type) {
    return http.get(`/loans/type/${type}`);
  }

  // ---------------- Update ----------------
  updateInterestRate(loanId, newRate) {
    return http.put(`/loans/${loanId}/interest-rate`, null, {
      params: { newRate },
    });
  }
}

export default new LoanService();
