import http from "../http-common";

class NotificationService {
  getMyNotifications = () => {
    return http.get(`/notifications/me`);
  };

  markAsRead = (id) => {
    return http.put(`/notifications/${id}/read`);
  };
}

export default new NotificationService();