import MainLayout from "../../layouts/MainLayout";

import { useAuth } from "../../context/AuthContext";

import SavedModels from "./SavedModels/SavedModels";

import translations from "../../data/translations";

import {
  CreditCard,
  Bell,
  Globe,
  Moon,
  LogOut,
  ChevronDown,
  ChevronUp,
  Pencil,
  Shield,
  UserX,
} from "lucide-react";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useApp } from "../../context/AppContext";

import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [openSection, setOpenSection] = useState(null);

  const [editing, setEditing] = useState(false);

  const {
    darkMode,
    setDarkMode,

    notifications,
    setNotifications,

    notificationList,
    clearNotifications,

    language,
    setLanguage,

    savedModels,
    subscriptionPlan,
  } = useApp();

  const { user, updateProfile, logout } = useAuth();

  if (!user) {
    return (
      <MainLayout>
        <div className="profile-page">
          <div className="no-account-card">
            <div className="no-account-icon-wrapper">
              <UserX size={44} />
            </div>

            <h1>Sign In Required</h1>

            <p>Access your elite booking agreements, active contracts, and saved model portfolios.</p>

            <div className="no-account-buttons">
              <button className="login-btn" onClick={() => navigate("/login")}>
                Login to Account
              </button>

              <button
                className="signup-btn"
                onClick={() => navigate("/signup")}
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  const [name, setName] = useState(user?.name || "");

  const [email, setEmail] = useState(user?.email || "");

  const [avatar, setAvatar] = useState(user?.avatar || "");

  const t = translations[language];

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleSave = () => {
    updateProfile({
      name,
      email,
      avatar,
    });

    setEditing(false);
  };

  return (
    <MainLayout>
      <div className="profile-page">
        <div className="profile-card">
          {/* TOP */}

          <div className="profile-top">
            <img
              src={
                avatar ||
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500"
              }
              alt="profile"
              className="profile-avatar"
            />

            <div className="profile-info">
              <span className="premium-badge">Premium Member</span>

              {editing ? (
                <div className="edit-fields">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <input
                    type="text"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                  />

                  <button className="save-profile-btn" onClick={handleSave}>
                    Save Profile
                  </button>
                </div>
              ) : (
                <>
                  <h1>{user?.name}</h1>

                  <p>{user?.email}</p>

                  <button className="edit-btn" onClick={() => setEditing(true)}>
                    <Pencil size={16} />
                    Edit Profile
                  </button>
                </>
              )}
            </div>
          </div>

          {/* SAVED */}

          <div className="menu-box">
            <div className="menu-item" onClick={() => toggleSection("saved")}>
              <div className="menu-left">
                <div>
                  <h3>{t.savedModels}</h3>

                  <p>{savedModels.length} Saved Models</p>
                </div>
              </div>

              {openSection === "saved" ? <ChevronUp /> : <ChevronDown />}
            </div>

            {openSection === "saved" && (
              <div className="dropdown-content">
                <SavedModels />
              </div>
            )}
          </div>

          {/* SUBSCRIPTION */}

          <div className="menu-box">
            <div
              className="menu-item"
              onClick={() => toggleSection("subscription")}
            >
              <div className="menu-left">
                <CreditCard size={22} />

                <div>
                  <h3>Subscription</h3>

                  <p>{subscriptionPlan}</p>
                </div>
              </div>

              {openSection === "subscription" ? <ChevronUp /> : <ChevronDown />}
            </div>

            {openSection === "subscription" && (
              <div className="dropdown-content">
                <div className="subscription-card">
                  <h4>Active Plan: {subscriptionPlan}</h4>

                  <p style={{ marginTop: "8px", color: "rgba(43, 29, 20, 0.7)" }}>
                    Unlock premium features, unlimited model access, and
                    exclusive partnerships.
                  </p>

                  <button
                    className="upgrade-btn"
                    onClick={() => navigate("/subscription")}
                    style={{
                      marginTop: "16px",
                      padding: "12px 20px",
                      background: "linear-gradient(145deg, #8b5e3c, #6f4e37)",
                      color: "#fff",
                      border: "none",
                      borderRadius: "12px",
                      fontWeight: "700",
                      cursor: "pointer",
                      width: "100%",
                      transition: "0.2s"
                    }}
                  >
                    Change / Upgrade Plan
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* NOTIFICATIONS */}

          <div className="menu-box">
            <div
              className="menu-item"
              onClick={() => toggleSection("notifications")}
            >
              <div className="menu-left">
                <Bell size={22} />

                <div>
                  <h3>Notifications</h3>

                  <p>{notificationList.length} Notifications</p>
                </div>
              </div>

              {openSection === "notifications" ? (
                <ChevronUp />
              ) : (
                <ChevronDown />
              )}
            </div>

            {openSection === "notifications" && (
              <div className="dropdown-content">
                <div className="notification-toggle-box">
                  <span>Enable Notifications</span>

                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications}
                      onChange={() => setNotifications(!notifications)}
                    />

                    <span className="slider"></span>
                  </label>
                </div>

                {notificationList.length === 0 ? (
                  <p className="empty-notif">No notifications</p>
                ) : (
                  <div className="notif-list">
                    {notificationList.map((notif) => (
                      <div key={notif.id} className="notif-card">
                        <p>{notif.text}</p>

                        <span>{notif.time}</span>
                      </div>
                    ))}
                  </div>
                )}

                {notificationList.length > 0 && (
                  <button
                    className="clear-notif-btn"
                    onClick={clearNotifications}
                  >
                    Clear Notifications
                  </button>
                )}
              </div>
            )}
          </div>

          {/* LANGUAGE */}

          <div className="menu-box">
            <div
              className="menu-item"
              onClick={() => toggleSection("language")}
            >
              <div className="menu-left">
                <Globe size={22} />

                <div>
                  <h3>Language</h3>

                  <p>{language}</p>
                </div>
              </div>

              {openSection === "language" ? <ChevronUp /> : <ChevronDown />}
            </div>

            {openSection === "language" && (
              <div className="dropdown-content">
                <div className="language-options">
                  <button onClick={() => setLanguage("English")}>
                    English
                  </button>

                  <button onClick={() => setLanguage("French")}>French</button>

                  <button onClick={() => setLanguage("Japanese")}>
                    Japanese
                  </button>

                  <button onClick={() => setLanguage("Korean")}>Korean</button>
                </div>
              </div>
            )}
          </div>

          {/* APPEARANCE */}

          <div className="menu-box">
            <div className="menu-item">
              <div className="menu-left">
                <Moon size={22} />

                <div>
                  <h3>Appearance</h3>

                  <p>Dark Mode</p>
                </div>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                />

                <span className="slider"></span>
              </label>
            </div>
          </div>

          {/* ADMIN PORTAL */}

          <div className="menu-box" onClick={() => navigate("/admin")} style={{ cursor: "pointer" }}>
            <div className="menu-item">
              <div className="menu-left">
                <Shield size={22} style={{ color: "#8b5e3c" }} />

                <div>
                  <h3>Admin Portal</h3>

                  <p>Access management dashboard, CRUD, and settings</p>
                </div>
              </div>
            </div>
          </div>

          {/* LOGOUT */}

          <div className="menu-box logout-box" onClick={logout}>
            <div className="menu-item">
              <div className="menu-left">
                <LogOut size={22} />

                <div>
                  <h3>Logout</h3>

                  <p>Sign out from account</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Profile;
