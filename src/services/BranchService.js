// src/services/BranchService.js
import http from "../http-common";

class BranchService {
  // ---------------- Create ----------------
  addBranch(branch) {
    return http.post(`/branches/add`, branch);
  }

  // ---------------- Read ----------------
  getBranchById(ifscCode) {
    return http.get(`/branches/get/${ifscCode}`);
  }

  getAllBranches() {
    return http.get(`/branches/getAll`);
  }

  // ---------------- Update ----------------
  updateBranch(ifscCode, branch) {
    return http.put(`/branches/update/${ifscCode}`, branch);
  }

  // ---------------- Delete ----------------
  deleteBranch(ifscCode) {
    return http.delete(`/branches/delete/${ifscCode}`);
  }
}

export default new BranchService();
