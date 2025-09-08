// src/services/AccountService.js
import http from "../http-common";

class AccountService {

  // We are removing the 'createAccount' method from this service
  // to align with the new backend flow that uses a dedicated
  // AccountRequestService for submitting new account requests.

  // ---------------- Read ----------------
  getAccountById(id) {
    return http.get(`/accounts/getById/${id}`);
  }

  getMyAccounts() {
    return http.get(`/accounts/my`);
  }

  getMyAccount(id) {
    return http.get(`/accounts/my/${id}`);
  }

  getAccountsByUserId(userId) {
    return http.get(`/accounts/getByUser/${userId}`);
  }

  getAccountByAccountNumber(number) {
    return http.get(`/accounts/getByNumber/${number}`);
  }

  getAccountsByStatus(status) {
    return http.get(`/accounts/getByStatus/${status}`);
  }

  // ---------------- Update ----------------
  updateAccount(id, account) {
    return http.put(`/accounts/update/${id}`, account);
  }

  // ---------------- Delete ----------------
  deleteAccount(id) {
    return http.delete(`/accounts/delete/${id}`);
  }

  // ---------------- Account Statement ----------------
  getAccountStatement(accountId, from, to, format = "pdf") {
    return http.get(`/accounts/${accountId}/statement`, {
      params: { from, to, format },
      responseType: "blob" // important for file downloads
    });
  }
}

export default new AccountService();