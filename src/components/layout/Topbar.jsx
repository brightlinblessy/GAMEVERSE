import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

export default function Topbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/store?q=${encodeURIComponent(search.trim())}`);
  };

  const displayName = user?.displayName || user?.email?.split("@")[0] || "Player";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <header className="topbar">
      <a href="/" className="topbar-logo">
        <div className="logo-icon">🎮</div>
        <span className="logo-text">GameVerse</span>
      </a>

      <div className="topbar-nav-btns">
        <button className="nav-btn" onClick={() => navigate(-1)} title="Back">◀</button>
        <button className="nav-btn" onClick={() => navigate(1)} title="Forward">▶</button>
      </div>

      <form className="topbar-search" onSubmit={handleSearch}>
        <span className="search-icon">🔍</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search games, store, news..."
        />
      </form>

      {/* Download indicator */}
      <div className="topbar-download">
        <span className="dl-icon">⬇</span>
        <div className="dl-info">
          <div className="dl-title">Downloading… 2.45 GB / 5.60 GB (43%)</div>
          <div className="dl-progress-bar">
            <div className="dl-progress-fill" style={{ width: "43%" }} />
          </div>
        </div>
      </div>

      <div className="topbar-spacer" />

      {/* Bell */}
      <button className="topbar-icon-btn" title="Notifications" onClick={() => navigate("/profile")}>
        🔔
        <span className="topbar-notif-dot" />
      </button>

      {/* Messages */}
      <button className="topbar-icon-btn" title="Messages" onClick={() => navigate("/profile")}>
        ✉
      </button>

      {/* Profile dropdown */}
      <div className="dropdown" ref={dropRef}>
        <div className="topbar-profile" onClick={() => setDropOpen((p) => !p)}>
          <div className="avatar">
            {user?.photoURL
              ? <img src={user.photoURL} alt={displayName} />
              : initials}
          </div>
          <div className="topbar-profile-info">
            <div className="topbar-profile-name">{displayName}</div>
            <div className="topbar-profile-status">● Online</div>
          </div>
          <span style={{ color: "var(--text-muted)", fontSize: 11 }}>▾</span>
        </div>

        {dropOpen && (
          <div className="dropdown-menu">
            <button className="dropdown-item" onClick={() => { navigate("/profile"); setDropOpen(false); }}>
              👤 Profile
            </button>
            <button className="dropdown-item" onClick={() => { navigate("/settings"); setDropOpen(false); }}>
              ⚙️ Settings
            </button>
            <button className="dropdown-item" onClick={() => { toggleTheme(); setDropOpen(false); }}>
              {theme === "dark" ? "☀️" : "🌙"} {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
            <div className="dropdown-divider" />
            <button className="dropdown-item danger" onClick={logout}>
              🚪 Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
