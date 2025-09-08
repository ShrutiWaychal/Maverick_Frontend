// src/services/AccountRequestService.js
import http from "../http-common";

class AccountRequestService {
  // Submit a new account creation request
  submitAccountRequest(request) {
    return http.post("/account-requests/request", request);
  }

  // Get all pending account requests (for employee/admin view)
  getPendingRequests() {
    return http.get("/account-requests/pending");
  }

  // Approve a specific account request (for employee/admin action)
  approveAccountRequest(requestId) {
    return http.put(`/account-requests/approve/${requestId}`);
  }
}

export default new AccountRequestService();