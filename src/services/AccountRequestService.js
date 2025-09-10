// src/services/AccountRequestService.js
import http from "../http-common";

class AccountRequestService {
  // Submit a new account request (used by customer)
  submitAccountRequest(request) {
    return http.post("/account-requests/request", request);
  }

  // Get all pending requests (for admin/employee)
  getPendingRequests() {
    return http.get("/account-requests/pending");
  }

  // Approve a request

  getRequestsByStatus(status) {
    return http.get(`/account-closures?status=${status}`);
  }

  approveClosure(requestId) {
    return http.put(`/account-closures/approve/${requestId}`);
  }

  rejectClosure(requestId) {
    return http.put(`/account-closures/reject/${requestId}`);
  }
}

export default new AccountRequestService();
