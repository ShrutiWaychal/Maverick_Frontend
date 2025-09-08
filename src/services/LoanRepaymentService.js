// src/services/LoanRepaymentService.js
import http from "../http-common";

class LoanRepaymentService {
  // ---------------- Create ----------------
  addRepayment(repayment) {
    return http.post(`/loan-repayments/add`, repayment);
  }

  // ---------------- Admin/Employee Views ----------------
  getAllRepayments() {
    return http.get(`/loan-repayments/getAll`);
  }

  getRepaymentsByApplication(applicationId) {
    return http.get(`/loan-repayments/getByApplication/${applicationId}`);
  }

  getRepaymentsBetween(from, to) {
    return http.get(`/loan-repayments/getBetweenDates`, {
      params: { from, to },
    });
  }
}

export default new LoanRepaymentService();
