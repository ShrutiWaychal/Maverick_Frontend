import React, { useEffect, useState } from "react";
import NotificationService from "../../services/NotificationService";
import { BsBell } from "react-icons/bs";

export default function NotificationsDropdown() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    NotificationService.getMyNotifications()
      .then(res => setNotifications(res.data))
      .catch(err => console.error("Failed to fetch notifications", err));
  }, []);

  const handleMarkAsRead = (id) => {
    NotificationService.markAsRead(id)
      .then(() => {
        setNotifications(prev =>
          prev.map(n =>
            n.notificationId === id ? { ...n, read: true } : n
          )
        );
      })
      .catch(err => console.error("Failed to mark as read", err));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="position-relative me-2">
      <button
        className="btn btn-outline-light btn-sm"
        onClick={() => setOpen(prev => !prev)}
      >
        <BsBell size={20} />
        {unreadCount > 0 && (
          <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          className="dropdown-menu dropdown-menu-end shadow mt-2 show"
          style={{ minWidth: "250px" }}
        >
          {notifications.length === 0 ? (
            <span className="dropdown-item-text">No notifications</span>
          ) : (
            notifications.map(n => (
              <button
                key={n.notificationId}
                className={`dropdown-item d-flex justify-content-between align-items-center ${
                  n.read ? "" : "fw-bold"
                }`}
                onClick={() => handleMarkAsRead(n.notificationId)}
              >
                <span>{n.title}</span>
                {!n.read && <span className="badge bg-primary">New</span>}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
