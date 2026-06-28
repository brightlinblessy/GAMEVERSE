import React, { useState } from "react";
import { gamesData, newsData } from "../../firebase/seedData";

// ─── LIBRARY ────────────────────────────────────────────
export function Library() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Installed", "Favorites"];

  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 6 }}>Library</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>{gamesData.length} games in your collection</p>

      <div className="filter-row">
        {filters.map((f) => (
          <button key={f} className={`filter-chip${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="games-grid">
        {gamesData.map((g) => (
          <div className="game-card" key={g.id}>
            <img src={g.image} alt={g.title} className="game-card-img" />
            <div className="game-card-body">
              <div className="game-card-title">{g.title}</div>
              <div className="game-card-genre">{g.genre}</div>
              <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
                <button className="btn btn-primary btn-sm">▶ Play</button>
                <button className="btn btn-outline btn-sm">⚙</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── STORE ───────────────────────────────────────────────
export function Store() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Featured", "Deals", "All Games", "Wishlist", "Cart"];

  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 6 }}>Store</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>Discover your next favorite game</p>

      <div className="filter-row">
        {categories.map((c) => (
          <button key={c} className={`filter-chip${filter === c ? " active" : ""}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      <div className="games-grid">
        {gamesData.map((g) => (
          <div className="game-card" key={g.id}>
            <img src={g.image} alt={g.title} className="game-card-img" />
            <div className="game-card-body">
              <div className="game-card-title">{g.title}</div>
              <div className="game-card-genre">{g.genre}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
                {g.tags?.map((t) => <span key={t} className="tag tag-blue">{t}</span>)}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                <span className="game-card-price">${g.price}</span>
                <button className="btn btn-primary btn-sm">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── GAME UPDATES ─────────────────────────────────────────
export function Updates() {
  const [filter, setFilter] = useState("All Updates");
  const filters = ["All Updates", "Downloading", "Queue", "Installed"];

  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 6 }}>
        Game Updates <span style={{ background: "var(--accent)", color: "#fff", fontSize: "0.75rem", padding: "2px 8px", borderRadius: "12px", marginLeft: 8 }}>3</span>
      </h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>Keep your games up to date</p>

      <div className="filter-row">
        {filters.map((f) => (
          <button key={f} className={`filter-chip${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {gamesData.filter((g) => g.updateStatus).map((g) => (
          <div key={g.id} style={{ display: "flex", gap: 14, padding: 16, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", alignItems: "center" }}>
            <img src={g.image} alt={g.title} style={{ width: 60, height: 60, borderRadius: "var(--radius-sm)", objectFit: "cover" }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>{g.title}</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Update {g.updateVersion} • {g.updateSize}</div>
              {g.updateStatus === "downloading" && (
                <>
                  <div style={{ height: 4, background: "var(--border)", borderRadius: 2, marginTop: 8, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${g.updateProgress}%`, background: "linear-gradient(90deg, var(--accent), #7c5af7)", borderRadius: 2, transition: "width 0.5s" }} />
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--accent)", marginTop: 4 }}>Downloading… {g.updateProgress}%</div>
                </>
              )}
            </div>
            <div>
              {g.updateStatus === "downloading" && <button className="btn btn-outline btn-sm">⏸ Pause</button>}
              {g.updateStatus === "queued" && <button className="btn btn-outline btn-sm">⬇ Queue</button>}
              {g.updateStatus === "install" && <button className="btn btn-primary btn-sm">Install</button>}
              {g.updateStatus === "installed" && <span className="tag tag-green">✓ Updated</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── NEWS ─────────────────────────────────────────────────
export function News() {
  const [filter, setFilter] = useState("All News");
  const categories = ["All News", "Announcements", "Events", "Community"];

  return (
    <div className="page-content">
      <h1 style={{ fontFamily: "Rajdhani", fontSize: "1.6rem", fontWeight: 700, marginBottom: 6 }}>
        News <span style={{ background: "var(--red)", color: "#fff", fontSize: "0.75rem", padding: "2px 8px", borderRadius: "12px", marginLeft: 8 }}>8</span>
      </h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>Stay up to date with the gaming world</p>

      <div className="filter-row">
        {categories.map((c) => (
          <button key={c} className={`filter-chip${filter === c ? " active" : ""}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {newsData.map((n) => (
          <div key={n.id} style={{ display: "flex", gap: 16, padding: 18, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", cursor: "pointer", transition: "border-color 0.2s" }}
            onMouseOver={(e) => e.currentTarget.style.borderColor = "var(--accent-border)"}
            onMouseOut={(e) => e.currentTarget.style.borderColor = "var(--border)"}
          >
            <img src={n.image} alt={n.title} style={{ width: 100, height: 70, borderRadius: "var(--radius-sm)", objectFit: "cover", flexShrink: 0 }} />
            <div>
              <span className="tag tag-blue" style={{ marginBottom: 8, display: "inline-flex" }}>{n.category}</span>
              <h3 style={{ fontWeight: 700, marginBottom: 6, marginTop: 6 }}>{n.title}</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>{n.body}</p>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 8 }}>{n.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
