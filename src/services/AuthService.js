// // src/services/AuthService.js
// import http from "../http-common";

// class AuthService {
//   // Register new user
//   register(user) {
//     return http.post(`/auth/register`, user);
//   }

//   // Login and get JWT token
//   login(credentials) {
//     return http.post(`/auth/login`, credentials);
//   }
// }

// export default new AuthService();
// src/services/AuthService.js
// import http from "../http-common";

// class AuthService {
//   // Register new user
//   register(user) {
//     return http.post(`/auth/register`, user);
//   }

//   // Login and get JWT token
//   async login(credentials) {
//     try {
//       const response = await http.post(`/auth/login`, credentials);

//       // CRITICAL: Save the token in localStorage
//       if (response.data.token) {
//         localStorage.setItem("token", response.data.token);
//       }
      
//       return response.data;
//     } catch (error) {
//       throw error;
//     }
//   }

//   logout() {
//     localStorage.removeItem("token");
//   }
// }

// export default new AuthService();
import http from "../http-common";

class AuthService {
  // Register new user
  register(user) {
    return http.post(`/auth/register`, user);
  }

  // Login and get JWT token
  async login(credentials) {
    try {
      // Return the full response object, which contains the token in .data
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