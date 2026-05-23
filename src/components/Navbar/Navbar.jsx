import { Bell } from "lucide-react";
import translations from "../../data/translations";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./Navbar.css";

function Navbar() {
  const { language } = useApp();

  const t = translations[language];

  const [openNotif, setOpenNotif] = useState(false);

  const { notificationList, clearNotifications } = useApp();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ModelMarket
      </Link>

      <div className="nav-links">
        <Link to="/">{t.home}</Link>

        <Link to="/contracts">{t.contracts}</Link>

        <Link to="/profile">{t.profile}</Link>

        <Link to="/admin">Admin</Link>

        {/* NOTIFICATION */}

        <div className="notif-wrapper">
          <button
            className="notif-btn"
            onClick={() => setOpenNotif(!openNotif)}
          >
            <Bell size={19} />

            {notificationList.length > 0 && (
              <span className="notif-badge">{notificationList.length}</span>
            )}
          </button>

          {openNotif && (
            <div className="notif-dropdown">
              <div className="notif-header">
                <h4>{t.notifications}</h4>

                {notificationList.length > 0 && (
                  <button
                    className="clear-all-btn"
                    onClick={clearNotifications}
                  >
                    {t.clearAll}
                  </button>
                )}
              </div>

              {notificationList.length === 0 ? (
                <p className="empty-notif">{t.noNotifications}</p>
              ) : (
                notificationList.map((notif) => (
                  <div key={notif.id} className="notif-item">
                    <p>{notif.text}</p>

                    <span>{notif.time}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
