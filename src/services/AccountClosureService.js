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
}

export default new AccountClosureRequestService();




