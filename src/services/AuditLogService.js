// src/services/AuditLogService.js
import http from "../http-common";

class AuditLogService {
    getAllLogs() {
    return http.get(`/auditLogs/getAll`);
  }
  // ---------------- Create ----------------
  addAuditLog(log) {
    return http.post(`/auditLogs/add`, log);
  }

  // ---------------- Read ----------------
  getLogsByUserId(userId) {
    return http.get(`/auditLogs/getAllByUser/${userId}`);
  }

  getLogsByKeyword(keyword) {
    return http.get(`/auditLogs/getByKeyword/${keyword}`);
  }

  getLogsBetween(from, to) {
    // from and to should be ISO strings, e.g., "2025-08-01T00:00:00"
    return http.get(`/auditLogs/getBetween/${from}/${to}`);
  }
}

export default new AuditLogService();

