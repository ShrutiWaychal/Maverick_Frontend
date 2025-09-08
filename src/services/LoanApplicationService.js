// src/services/LoanApplicationService.js
import http from "../http-common";

class LoanApplicationService {
  // ---------------- Customer ----------------
  applyLoan(application) {
    return http.post(`/loanApplications/apply`, application);
  }

  getApplicationsByUser(userId) {
    return http.get(`/loanApplications/getByUser/${userId}`);
  }

  // ---------------- Employee/Admin ----------------
  getApplicationsByStatus(status) {
    return http.get(`/loanApplications/getByStatus/${status}`);
  }

  approveLoan(applicationId) {
    return http.put(`/loanApplications/approve/${applicationId}`);
  }

  rejectLoan(applicationId) {
    return http.put(`/loanApplications/reject/${applicationId}`);
  }

  disburseLoan(applicationId) {
    return http.put(`/loanApplications/disburse/${applicationId}`);
  }
}

export default new LoanApplicationService();
