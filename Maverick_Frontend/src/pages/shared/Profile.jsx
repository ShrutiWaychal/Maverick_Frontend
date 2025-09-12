
import React, { useState, useEffect } from "react";
import { useAuth } from "../../components/context/AuthContext";
import ProfileForm from "../../components/forms/ProfileForm";
import UserService from "../../services/UserService";

export default function Profile() {
  const { user } = useAuth(); 
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user?.email) {
      
      UserService.getUserByEmail(user.email)
        .then((res) => setProfile(res.data))
        .catch((err) => console.error("Error fetching profile:", err));
    }
  }, [user]);

  const handleUpdate = async (formData) => {
    try {
      await UserService.updateUser(formData);
      setMessage("✅ Profile updated successfully");
      setProfile(formData);

      
      localStorage.setItem("user", JSON.stringify(formData));
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to update profile");
    }
  };

  if (!profile) return <div className="text-center py-5">Loading profile...</div>;

  return (
    <div className="container py-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="mb-4">My Profile</h3>

          {message && (
            <div className={`alert ${message.includes("✅") ? "alert-success" : "alert-danger"}`}>
              {message}
            </div>
          )}

          <ProfileForm initialValues={profile} onSubmit={handleUpdate} />
        </div>
      </div>
    </div>
  );
}
