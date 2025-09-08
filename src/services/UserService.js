// src/services/UserService.js
import http from "../http-common";

class UserService {
  // Create a new user (ADMIN, EMPLOYEE)
  createUser(user) {
    return http.post(`/users/add`, user);
  }
  registerCustomer(customerData) {
    return http.post("/users/register", customerData);
  }

    getLoggedInUserProfile() {
    return http.get(`/users/me`);
  }
  // Get all users (ADMIN, EMPLOYEE)
  getAllUsers() {
    return http.get(`/users/getAll`);
  }

  // Get user by ID (ADMIN, EMPLOYEE)
  getUserById(id) {
    return http.get(`/users/${id}`);
  }

  // Update user by ID (ADMIN, EMPLOYEE)
  updateUser(id, user) {
    return http.put(`/users/${id}`, user);
  }

  // Delete user by ID (ADMIN, EMPLOYEE)
  deleteUser(id) {
    return http.delete(`/users/${id}`);
  }

  // Search users (ADMIN only)
  searchUsers(keyword) {
    return http.get(`/users/search`, { params: { keyword } });
  }

  // Search customers (EMPLOYEE only)
  searchCustomers(keyword) {
    return http.get(`/users/search-customer`, { params: { keyword } });
  }

  // Get logged-in user profile (CUSTOMER)
  getMyProfile() {
    return http.get(`/users/me`);
  }

  // Update logged-in user profile (CUSTOMER)
  updateMyProfile(user) {
    return http.put(`/users/me`, user);
  }
}

export default new UserService();


