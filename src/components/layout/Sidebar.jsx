import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const navLinks = [
  { to: "/dashboard", icon: "🏠", label: "Dashboard" },
  { to: "/library", icon: "📚", label: "Library" },
  { to: "/store", icon: "🛒", label: "Store" },
  { to: "/updates", icon: "🔄", label: "Game Update", badge: 3 },
  { to: "/news", icon: "📰", label: "News", badge: 8 },
];

const quickLinks = [
  { to: "/wishlist", icon: "♡", label: "My Wishlist" },
  { to: "/achievements", icon: "🏆", label: "Achievements" },
  { to: "/friends", icon: "👥", label: "Friends" },
  { to: "/downloads", icon: "⬇", label: "Downloads" },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      {/* Main Nav */}
      <div style={{ paddingTop: 8 }}>
        {navLinks.map(({ to, icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            <span className="nav-icon">{icon}</span>
            <span className="nav-label">{label}</span>
            {badge && <span className="badge">{badge}</span>}
          </NavLink>
        ))}
      </div>

      <div className="sidebar-divider" />

      {/* Quick Access */}
      <div className="sidebar-section-title">Quick Access</div>
      {quickLinks.map(({ to, icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
        >
          <span className="nav-icon">{icon}</span>
          <span className="nav-label">{label}</span>
        </NavLink>
      ))}

      <div className="sidebar-spacer" />
      <div className="sidebar-divider" />

      {/* Bottom */}
      <div className="sidebar-bottom">
        <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          <span className="nav-icon">⚙️</span>
          <span className="nav-label">Settings</span>
        </NavLink>
        <NavLink to="/support" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          <span className="nav-icon">💬</span>
          <span className="nav-label">Support</span>
        </NavLink>
        <button className="nav-link" onClick={toggleTheme}>
          <span className="nav-icon">{theme === "dark" ? "☀️" : "🌙"}</span>
          <span className="nav-label">{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button>
        <button className="nav-link" onClick={logout}>
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Logout</span>
        </button>
        <button className="nav-link" onClick={() => {}}>
          <span className="nav-icon">◀</span>
          <span className="nav-label">Collapse</span>
        </button>
      </div>
    </aside>
  );
}
