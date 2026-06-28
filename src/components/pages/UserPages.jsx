import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { achievementsData, gamesData, friendsData } from "../../firebase/seedData";

// ─── PROFILE ─────────────────────────────────────────────
export function Profile() {
  const { user } = useAuth();
  const displayName = user?.displayName || user?.email?.split("@")[0] || "Player";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 20 }}>Profile</h1>

      <div className="profile-header">
        <div className="profile-avatar">
          {user?.photoURL ? <img src={user.photoURL} alt={displayName} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initials}
        </div>
        <div>
          <div className="profile-name">{displayName}</div>
          <div className="profile-email">{user?.email}</div>
          <div className="profile-level">⭐ Level 42 — Elite Gamer</div>
        </div>
      </div>

      <div className="profile-stats">
        {[
          { v: "142", l: "Games Played" },
          { v: "38", l: "Achievements" },
          { v: "284h", l: "Playtime" },
          { v: "#156", l: "Global Rank" },
        ].map((s) => (
          <div className="stat-box" key={s.l}>
            <div className="stat-val">{s.v}</div>
            <div className="stat-lbl">{s.l}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontFamily: "Rajdhani", fontSize: "1rem", fontWeight: 700, marginBottom: 14, textTransform: "uppercase", letterSpacing: 1 }}>Recent Achievements</h2>
      <div className="achievements-grid">
        {achievementsData.slice(0, 4).map((a) => (
          <AchievementCard key={a.id} a={a} />
        ))}
      </div>
    </div>
  );
}

// ─── ACHIEVEMENTS ─────────────────────────────────────────
export function Achievements() {
  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 6 }}>Achievements</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>
        {achievementsData.filter((a) => a.earned).length} / {achievementsData.length} unlocked
      </p>
      <div className="achievements-grid">
        {achievementsData.map((a) => <AchievementCard key={a.id} a={a} />)}
      </div>
    </div>
  );
}

function AchievementCard({ a }) {
  return (
    <div className={`achievement-card${a.earned ? " earned" : ""}`}>
      <div className="achievement-icon">{a.icon}</div>
      <div className="achievement-info">
        <div className="achievement-title">{a.title}</div>
        <div className="achievement-desc">{a.desc}</div>
        {a.earned && <div className="achievement-earned">✓ Earned</div>}
        {!a.earned && <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 6 }}>Locked</div>}
      </div>
    </div>
  );
}

// ─── FRIENDS ──────────────────────────────────────────────
export function Friends() {
  const allFriends = [...friendsData.online, ...friendsData.offline];

  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 6 }}>Friends</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>{friendsData.online.length} online · {friendsData.offline.length} offline</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {allFriends.map((f) => (
          <div key={f.id} style={{ display: "flex", gap: 14, padding: "12px 16px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", alignItems: "center" }}>
            <div className="friend-avatar" style={{ width: 40, height: 40, fontSize: 15, opacity: f.online ? 1 : 0.5 }}>
              {f.name.slice(0, 2)}
              <span className={`friend-status-dot ${f.online ? "online" : "offline"}`} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{f.name}</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{f.status}</div>
            </div>
            {f.online && <button className="btn btn-outline btn-sm">💬 Chat</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── WISHLIST ─────────────────────────────────────────────
export function Wishlist() {
  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 20 }}>My Wishlist</h1>
      <div className="games-grid">
        {gamesData.slice(0, 3).map((g) => (
          <div className="game-card" key={g.id}>
            <img src={g.image} alt={g.title} className="game-card-img" />
            <div className="game-card-body">
              <div className="game-card-title">{g.title}</div>
              <div className="game-card-genre">{g.genre}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                <span className="game-card-price">${g.price}</span>
                <button className="btn btn-primary btn-sm">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DOWNLOADS ────────────────────────────────────────────
export function Downloads() {
  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 20 }}>Downloads</h1>
      {gamesData.filter((g) => g.updateStatus === "downloading" || g.updateStatus === "queued").map((g) => (
        <div key={g.id} style={{ display: "flex", gap: 14, padding: 16, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", marginBottom: 10, alignItems: "center" }}>
          <img src={g.image} alt={g.title} style={{ width: 60, height: 60, borderRadius: "var(--radius-sm)", objectFit: "cover" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700 }}>{g.title}</div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: 8 }}>{g.updateSize}</div>
            <div style={{ height: 5, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${g.updateProgress}%`, background: "linear-gradient(90deg, var(--accent), #7c5af7)", transition: "width 1s" }} />
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "0.85rem", color: "var(--accent)", fontWeight: 600 }}>{g.updateProgress}%</div>
            <button className="btn btn-outline btn-sm" style={{ marginTop: 4 }}>Pause</button>
          </div>
        </div>
      ))}
      {gamesData.filter((g) => g.updateStatus === "installed").slice(0, 2).map((g) => (
        <div key={g.id} style={{ display: "flex", gap: 14, padding: 16, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", marginBottom: 10, alignItems: "center", opacity: 0.7 }}>
          <img src={g.image} alt={g.title} style={{ width: 60, height: 60, borderRadius: "var(--radius-sm)", objectFit: "cover" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700 }}>{g.title}</div>
            <div style={{ fontSize: "0.78rem", color: "var(--green)" }}>✓ Installed — {g.size}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── SETTINGS ─────────────────────────────────────────────
export function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [notifs, setNotifs] = useState(true);
  const [autoUpdate, setAutoUpdate] = useState(true);

  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 20 }}>Settings</h1>

      {[
        {
          title: "Account",
          rows: [
            { label: "Email", value: user?.email || "—" },
            { label: "Username", value: user?.displayName || "Player" },
            { label: "Account Type", value: "Free" },
          ],
        },
        {
          title: "Appearance",
          rows: [
            { label: "Theme", value: theme === "dark" ? "Dark" : "Light", action: <Toggle on={theme === "dark"} onToggle={toggleTheme} /> },
          ],
        },
        {
          title: "Notifications",
          rows: [
            { label: "Push Notifications", action: <Toggle on={notifs} onToggle={() => setNotifs((p) => !p)} /> },
            { label: "Auto-Update Games", action: <Toggle on={autoUpdate} onToggle={() => setAutoUpdate((p) => !p)} /> },
          ],
        },
        {
          title: "Firebase",
          rows: [
            { label: "Firestore (Games, Library)", value: "🟢 Connected" },
            { label: "Realtime DB (Chat)", value: "🟢 Connected" },
            { label: "Authentication", value: "🟢 Active" },
          ],
        },
      ].map((sec) => (
        <div className="settings-section" key={sec.title}>
          <div className="settings-section-header">{sec.title}</div>
          {sec.rows.map((r) => (
            <div className="settings-row" key={r.label}>
              <span className="settings-row-label">{r.label}</span>
              {r.action ? r.action : <span style={{ color: "var(--accent)", fontWeight: 500 }}>{r.value}</span>}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Toggle({ on, onToggle }) {
  return <button className={`toggle-switch${on ? " on" : ""}`} onClick={onToggle} />;
}

// ─── SUPPORT ──────────────────────────────────────────────
export function Support() {
  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 6 }}>Support</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>How can we help you?</p>

      {[
        { icon: "🐛", title: "Report a Bug", desc: "Found something broken? Let us know." },
        { icon: "💬", title: "Live Chat", desc: "Chat with our support team in real time." },
        { icon: "📖", title: "Documentation", desc: "Browse guides and FAQs." },
        { icon: "📧", title: "Email Support", desc: "Send us a message at support@gameverse.com" },
      ].map((item) => (
        <div key={item.title} style={{ display: "flex", gap: 16, padding: 18, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", marginBottom: 12, cursor: "pointer", transition: "border-color 0.2s", alignItems: "center" }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = "var(--accent-border)"}
          onMouseOut={(e) => e.currentTarget.style.borderColor = "var(--border)"}
        >
          <div style={{ width: 44, height: 44, background: "var(--accent-bg)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{item.icon}</div>
          <div>
            <div style={{ fontWeight: 700 }}>{item.title}</div>
            <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: 2 }}>{item.desc}</div>
          </div>
          <span style={{ marginLeft: "auto", color: "var(--text-muted)" }}>›</span>
        </div>
      ))}
    </div>
  );
}
