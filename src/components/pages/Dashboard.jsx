import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/config";
import { gamesData, newsData } from "../../firebase/seedData";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [games, setGames] = useState(gamesData);
  const [news, setNews] = useState(newsData);
  const [featuredIdx, setFeaturedIdx] = useState(0);

  const displayName = user?.displayName || user?.email?.split("@")[0] || "PlayerOne";

  useEffect(() => {
    const unsub1 = onSnapshot(collection(db, "games"), (s) => {
      if (!s.empty) setGames(s.docs.map((d) => ({ id: d.id, ...d.data() })));
    }, () => {});
    const unsub2 = onSnapshot(collection(db, "news"), (s) => {
      if (!s.empty) setNews(s.docs.map((d) => ({ id: d.id, ...d.data() })));
    }, () => {});
    return () => { unsub1(); unsub2(); };
  }, []);

  const featuredGames = games.filter((g) => g.category === "featured" || g.id === "cyber-legends");
  const featured = featuredGames[featuredIdx] || games[0];
  const recentGames = games.slice(0, 5);
  const updatesGames = games.filter((g) => g.updateStatus);

  useEffect(() => {
    const t = setInterval(() => setFeaturedIdx((i) => (i + 1) % (featuredGames.length || 1)), 5000);
    return () => clearInterval(t);
  }, [featuredGames.length]);

  return (
    <div className="page-content">
      <div className="welcome-header">
        <h1>Welcome back, {displayName}! 👋</h1>
        <p>Ready for your next adventure?</p>
      </div>

      {/* Featured Banner */}
      {featured && (
        <div className="featured-banner" style={{ marginBottom: 0 }}>
          <div className="featured-bg" style={{ backgroundImage: `url(${featured.image})` }} />
          <div className="featured-content">
            <div>
              <div className="featured-eyebrow">Featured Game</div>
              <div className="featured-title">{featured.title}</div>
              <div className="featured-desc">{featured.description}</div>
              <div className="featured-actions">
                <button className="btn btn-primary" onClick={() => navigate(`/store`)}>▶ Play Now</button>
                <button className="btn btn-outline btn-sm">🔖</button>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="carousel-dots" style={{ marginBottom: 24 }}>
        {featuredGames.map((_, i) => (
          <span key={i} className={`dot${i === featuredIdx ? " active" : ""}`} onClick={() => setFeaturedIdx(i)} />
        ))}
      </div>

      {/* Recently Played */}
      <div className="section-header">
        <span className="section-title">Recently Played</span>
        <button className="view-all-link" onClick={() => navigate("/library")}>View All</button>
      </div>
      <div className="recent-games-row thin-scroll" style={{ marginBottom: 24 }}>
        {recentGames.map((g) => (
          <div className="recent-game-card" key={g.id} onClick={() => navigate("/library")}>
            <img src={g.image} alt={g.title} className="recent-game-img" />
            <div className="recent-game-info">
              <div className="recent-game-title">{g.title}</div>
              <div className="recent-game-time">Last played: {g.lastPlayed || "Recently"}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Grid */}
      <div className="dashboard-bottom">
        {/* Game Updates */}
        <div>
          <div className="section-header">
            <span className="section-title">Game Updates</span>
            <button className="view-all-link" onClick={() => navigate("/updates")}>View All</button>
          </div>
          {updatesGames.slice(0, 3).map((g) => (
            <UpdateItem key={g.id} game={g} />
          ))}
        </div>

        {/* Latest News */}
        <div>
          <div className="section-header">
            <span className="section-title">Latest News</span>
            <button className="view-all-link" onClick={() => navigate("/news")}>View All</button>
          </div>
          {news.map((n) => (
            <div className="news-item" key={n.id}>
              <img src={n.image} alt={n.title} className="news-thumb" />
              <div className="news-content">
                <div className="news-title">{n.title}</div>
                <div className="news-body">{n.body}</div>
                <div className="news-date">{n.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Premium Banner */}
      <div className="premium-banner">
        <div className="premium-icon">👑</div>
        <div className="premium-info">
          <div className="premium-title">Join GameVerse Premium</div>
          <div className="premium-desc">Exclusive rewards, early access and more!</div>
        </div>
        <button className="btn btn-primary btn-sm">Go Premium</button>
      </div>
    </div>
  );
}

function UpdateItem({ game }) {
  const statusColors = {
    downloading: "var(--accent)",
    queued: "var(--text-muted)",
    installed: "var(--green)",
    install: "var(--yellow)",
  };

  return (
    <div className="update-item">
      <img src={game.image} alt={game.title} className="update-thumb" />
      <div className="update-info">
        <div className="update-title">{game.title}</div>
        <div className="update-meta">Update {game.updateVersion} • {game.updateSize}</div>
        {game.updateStatus === "downloading" && (
          <>
            <div className="update-progress-bar">
              <div className="update-progress-fill" style={{ width: `${game.updateProgress}%` }} />
            </div>
            <div className="update-status" style={{ color: statusColors.downloading }}>
              Downloading… {game.updateProgress}%
            </div>
          </>
        )}
        {game.updateStatus === "queued" && (
          <div className="update-status" style={{ color: statusColors.queued }}>Queued</div>
        )}
        {game.updateStatus === "install" && (
          <div className="update-status" style={{ color: statusColors.install }}>Ready to Install</div>
        )}
        {game.updateStatus === "installed" && (
          <div className="update-status" style={{ color: statusColors.installed }}>✓ Up to date</div>
        )}
      </div>
      <div className="update-action">
        {game.updateStatus === "downloading" && <button className="icon-btn">⏸</button>}
        {(game.updateStatus === "queued" || game.updateStatus === "install") && <button className="icon-btn">⬇</button>}
      </div>
    </div>
  );
}
