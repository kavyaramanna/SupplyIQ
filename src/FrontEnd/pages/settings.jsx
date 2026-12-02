
import { useState } from "react";
import { Building2, User, Bell, ShieldCheck, Save } from "lucide-react";

function Settings() {
  const [company, setCompany] = useState({
    name: "SupplyIQ Technologies",
    email: "admin@supplyiq.com",
    location: "Bengaluru, India",
  });

  const [user, setUser] = useState({
    name: "Admin User",
    email: "admin@supplyiq.com",
    role: "Administrator",
  });

  const [notifications, setNotifications] = useState({
    lowStock: true,
    supplierRisk: true,
    bomUpdates: true,
    procurementUpdates: false,
  });

  const handleSave = () => {
    alert("Settings saved successfully! (Demo only)");
  };

  return (
    <div className="settings-page">
      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your company, account and application preferences.</p>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-heading">
          <Building2 size={20} />
          <div>
            <h2>Company Profile</h2>
            <p>Manage your organization information.</p>
          </div>
        </div>

        <div className="settings-form">
          <label>
            Company Name
            <input
              value={company.name}
              onChange={(e) =>
                setCompany({ ...company, name: e.target.value })
              }
            />
          </label>

          <label>
            Company Email
            <input
              type="email"
              value={company.email}
              onChange={(e) =>
                setCompany({ ...company, email: e.target.value })
              }
            />
          </label>

          <label>
            Location
            <input
              value={company.location}
              onChange={(e) =>
                setCompany({ ...company, location: e.target.value })
              }
            />
          </label>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-heading">
          <User size={20} />
          <div>
            <h2>User Profile</h2>
            <p>Manage your account details.</p>
          </div>
        </div>

        <div className="settings-form">
          <label>
            Full Name
            <input
              value={user.name}
              onChange={(e) =>
                setUser({ ...user, name: e.target.value })
              }
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              value={user.email}
              onChange={(e) =>
                setUser({ ...user, email: e.target.value })
              }
            />
          </label>

          <label>
            Role
            <input value={user.role} disabled />
          </label>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-heading">
          <Bell size={20} />
          <div>
            <h2>Notification Preferences</h2>
            <p>Choose which events should trigger notifications.</p>
          </div>
        </div>

        <div className="notification-settings">
          {[
            ["lowStock", "Low stock alerts"],
            ["supplierRisk", "Supplier risk notifications"],
            ["bomUpdates", "BOM processing updates"],
            ["procurementUpdates", "Procurement updates"],
          ].map(([key, label]) => (
            <label className="notification-option" key={key}>
              <span>{label}</span>
              <input
                type="checkbox"
                checked={notifications[key]}
                onChange={(e) =>
                  setNotifications({
                    ...notifications,
                    [key]: e.target.checked,
                  })
                }
              />
            </label>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-heading">
          <ShieldCheck size={20} />
          <div>
            <h2>Security</h2>
            <p>Account security and access management.</p>
          </div>
        </div>

        <p className="security-note">
          Authentication, password management and role-based access
          controls will be configured through the backend.
        </p>
      </div>

      <button className="add-button settings-save" onClick={handleSave}>
        <Save size={17} />
        Save Settings
      </button>
    </div>
  );
}

export default Settings;
