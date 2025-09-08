// src/pages/employee/EmployeeProfile.jsx
import React, { useState, useEffect } from "react";
import AppLayout from "../../components/layout/AppLayout";
import ProfileForm from "../../components/forms/ProfileForm";
import UserService from "../../services/UserService";
import PageHeader from "../../components/layout/PageHeader";

export default function EmployeeProfile() {
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");

  const fetchProfile = async () => {
    try {
      const res = await UserService.getLoggedInUserProfile();
      setProfile(res.data);
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdate = async (formData) => {
    try {
      await UserService.updateUser(formData.userId, formData);
      // Removed the tick icon
      setMessage("Profile updated successfully");
      setProfile(formData);
    } catch (err) {
      console.error(err);
      // Removed the cross icon
      setMessage("Failed to update profile");
    }
  };

  if (!profile) return <div className="text-center py-5">Loading profile...</div>;

  return (
    <AppLayout>
      <PageHeader title="My Profile" description="View and update your personal information." />
      <div className="container py-4">
        <div className="card shadow-sm">
          <div className="card-body">
            {message && (
              <div className={`alert ${message.includes("success") ? "alert-success" : "alert-danger"}`}>
                {message}
              </div>
            )}
            <ProfileForm initialValues={profile} onSubmit={handleUpdate} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}