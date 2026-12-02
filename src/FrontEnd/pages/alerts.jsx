
import { useState } from "react";
import {
  Bell,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Check,
} from "lucide-react";

const initialAlerts = [
  {
    id: 1,
    title: "Low Component Stock",
    message: "100uF Capacitor stock has dropped below the required threshold.",
    type: "warning",
    category: "Inventory",
    time: "10 minutes ago",
    read: false,
  },
  {
    id: 2,
    title: "Supplier Delivery Risk",
    message: "ElectroHub Solutions has a delayed delivery for an active order.",
    type: "danger",
    category: "Supplier",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    title: "BOM Processing Completed",
    message: "Smart Home Controller BOM has been successfully processed.",
    type: "success",
    category: "BOM",
    time: "3 hours ago",
    read: true,
  },
  {
    id: 4,
    title: "High Risk Component",
    message: "STM32 Microcontroller requires an alternative supplier review.",
    type: "warning",
    category: "Procurement",
    time: "Yesterday",
    read: false,
  },
];

function Alerts() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState("All");

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === "All") return true;
    if (filter === "Unread") return !alert.read;
    return alert.category === filter;
  });

  const markAsRead = (id) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, read: true } : alert
      )
    );
  };

  const markAllAsRead = () => {
    setAlerts((prev) =>
      prev.map((alert) => ({ ...alert, read: true }))
    );
  };

  const unreadCount = alerts.filter((alert) => !alert.read).length;

  const getIcon = (type) => {
    if (type === "danger") return <AlertCircle size={20} />;
    if (type === "success") return <CheckCircle size={20} />;
    return <AlertTriangle size={20} />;
  };

  return (
    <div className="alerts-page">
      <div className="page-heading components-heading">
        <div>
          <h1>Alerts & Notifications</h1>
          <p>
            Monitor inventory warnings, supplier risks and system updates.
          </p>
        </div>

        <button className="add-button" onClick={markAllAsRead}>
          <Check size={18} />
          Mark All as Read
        </button>
      </div>

      <div className="alert-summary">
        <div className="analytics-card">
          <p>Total Alerts</p>
          <h2>{alerts.length}</h2>
        </div>

        <div className="analytics-card">
          <p>Unread Alerts</p>
          <h2>{unreadCount}</h2>
        </div>

        <div className="analytics-card">
          <p>Read Alerts</p>
          <h2>{alerts.length - unreadCount}</h2>
        </div>
      </div>

      <div className="alert-filters">
        {["All", "Unread", "Inventory", "Supplier", "BOM", "Procurement"].map(
          (item) => (
            <button
              key={item}
              className={filter === item ? "filter-active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          )
        )}
      </div>

      <div className="alert-list">
        {filteredAlerts.map((alert) => (
          <div
            key={alert.id}
            className={`alert-item ${alert.read ? "read" : "unread"}`}
          >
            <div className={`alert-icon ${alert.type}`}>
              {getIcon(alert.type)}
            </div>

            <div className="alert-content">
              <div className="alert-title-row">
                <h3>{alert.title}</h3>
                {!alert.read && <span className="unread-dot" />}
              </div>

              <p>{alert.message}</p>

              <div className="alert-meta">
                <span>{alert.category}</span>
                <span>{alert.time}</span>
              </div>
            </div>

            {!alert.read && (
              <button
                className="mark-read-button"
                onClick={() => markAsRead(alert.id)}
              >
                Mark Read
              </button>
            )}
          </div>
        ))}

        {filteredAlerts.length === 0 && (
          <div className="empty-alerts">
            <Bell size={28} />
            <p>No alerts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Alerts;
