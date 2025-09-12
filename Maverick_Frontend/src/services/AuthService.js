import http from "../http-common";

class AuthService {
  // Register new user
  register(user) {
    return http.post(`/auth/register`, user);
  }

  // Login and get JWT token
  async login(credentials) {
    try {
      
      return await http.post(`/auth/login`, credentials);
    } catch (error) {
      throw error;
    }
  }

  logout() {
    localStorage.removeItem("token");
  }
}

export default new AuthService();