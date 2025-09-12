import http from "../http-common";

class AccountClosureRequestService {
  // Customer/Admin: Create a closure request
  requestClosure(request) {
    return http.post(`/closure-requests/add`, request);
  }

  // Employee/Admin: Get requests by status
  getRequestsByStatus(status) {
    return http.get(`/closure-requests/getByStatus/${status}`);
  }

  // Customer/Admin: Get requests by accountId
  getRequestsByAccountId(accountId) {
    return http.get(`/closure-requests/getByAccount/${accountId}`);
  }

  // Employee/Admin: Approve closure
  approveClosure(requestId) {
    return http.put(`/closure-requests/approve/${requestId}`);
  }

  // Employee/Admin: Reject closure
  rejectClosure(requestId) {
    return http.put(`/closure-requests/reject/${requestId}`);
  }
}

export default new AccountClosureRequestService();
