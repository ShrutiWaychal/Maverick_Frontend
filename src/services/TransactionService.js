// src/services/TransactionService.js
import http from "../http-common";

class TransactionService {
  // ---------------- Create ----------------
  createTransaction(transaction) {
    return http.post(`/transactions/add`, transaction);
  }

  // DEPOSIT and WITHDRAWAL should call the single createTransaction endpoint.
  // The 'transactionType' is now passed in the request body.
  deposit(transaction) {
    return this.createTransaction({
      ...transaction,
      transactionType: "DEPOSIT",
    });
  }

  withdraw(transaction) {
    return this.createTransaction({
      ...transaction,
      transactionType: "WITHDRAWAL",
    });
  }

  // ---------------- Admin/Employee View ----------------
  getAllTransactions() {
    return http.get(`/transactions/getAll`);
  }

  getTransactionsByAccountId(accountId) {
    return http.get(`/transactions/getByAccount/${accountId}`);
  }

  getTransactionsByType(type) {
    return http.get(`/transactions/getByType/${type}`);
  }

  getTransactionsBetweenDates(from, to) {
    return http.get(`/transactions/getBetweenDates`, {
      params: { from, to },
    });
  }

  filterTransactions(from, to) {
    return http.get(`/transactions/filter`, {
      params: { from, to },
    });
  }

  filterCustomerTransactions(accountId, from, to) {
    return http.get(`/transactions/filter/${accountId}`, {
      params: { from, to },
    });
  }

  // ---------------- Customer (Self-service) ----------------
  getMyTransactions(from, to) {
    return http.get(`/transactions/my`, {
      params: { from, to },
    });
  }

  getMyTransactionById(id) {
    return http.get(`/transactions/my/${id}`);
  }

  getLast10Transactions() {
    return http.get(`/transactions/my/last10`);
  }

  getLastMonthTransactions() {
    return http.get(`/transactions/my/lastMonth`);
  }
}

export default new TransactionService();