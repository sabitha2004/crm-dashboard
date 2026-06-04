import ThiranLogo from "../assets/Thiran-logo.png";
function Sidebar({ activePanel, setActivePanel, missedCount }) {
  const isAdmin = activePanel.startsWith("admin");

  const adminNav = [
    { id: "admin-dashboard", icon: "bi-grid-1x2", label: "Dashboard" },
    {
      id: "admin-calls",
      icon: "bi-telephone-inbound",
      label: "Call Logs",
      badge: missedCount,
    },
    { id: "admin-notifications", icon: "bi-bell", label: "Notifications" },
    { id: "admin-customers", icon: "bi-people", label: "Customers" },
  ];

  const ownerNav = [
    { id: "owner-dashboard", icon: "bi-grid-1x2", label: "Dashboard" },
    {
      id: "owner-alerts",
      icon: "bi-bell-fill",
      label: "My Alerts",
      badge: missedCount,
    },
    { id: "owner-followup", icon: "bi-reply-fill", label: "Follow Up" },
  ];

  const nav = isAdmin ? adminNav : ownerNav;

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <img src={ThiranLogo} alt="ShopCRM Logo" />
        </div>
        <div className="brand-name">
          <p>Thiran360AI</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="panel-tabs">
          <button
            className={`panel-tab ${isAdmin ? "active" : ""}`}
            onClick={() => setActivePanel("admin-dashboard")}
          >
            <i className="bi bi-shield-check" /> Admin
          </button>
          <button
            className={`panel-tab ${!isAdmin ? "active" : ""}`}
            onClick={() => setActivePanel("owner-dashboard")}
          >
            <i className="bi bi-shop" /> Owner
          </button>
        </div>

        <div className="nav-section-label">
          {isAdmin ? "Admin Panel" : "Shop Owner Panel"}
        </div>
        {nav.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${activePanel === item.id ? "active" : ""}`}
            onClick={() => setActivePanel(item.id)}
          >
            <i className={`bi ${item.icon}`} />
            {item.label}
            {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="nav-item">
          <i className="bi bi-gear" /> Settings
        </div>
        <div className="nav-item">
          <i className="bi bi-box-arrow-right" /> Logout
        </div>
      </div>
    </div>
  );
}
export default Sidebar;
