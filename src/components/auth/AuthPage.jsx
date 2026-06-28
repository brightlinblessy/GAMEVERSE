import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AuthPage() {
  const { login, register, loginWithGoogle, resetPassword, error, setError } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // login | register | forgot
  const [form, setForm] = useState({ email: "", password: "", confirm: "", displayName: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(form.email, form.password);
        navigate("/dashboard");
      } else if (mode === "register") {
        if (form.password !== form.confirm) throw new Error("Passwords do not match");
        if (form.password.length < 6) throw new Error("Password must be at least 6 characters");
        await register(form.email, form.password, form.displayName || "Player");
        navigate("/dashboard");
      } else {
        await resetPassword(form.email);
        setSuccess("Password reset email sent. Check your inbox.");
      }
    } catch (err) {
      setError(friendlyError(err.message || err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(""); setLoading(true);
    try {
      await loginWithGoogle();
      navigate("/dashboard");
    } catch (err) {
      setError(friendlyError(err.message || err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-bg-glow" style={{ top: -200, left: "30%" }} />
      <div className="auth-bg-glow" style={{ bottom: -200, right: "20%", background: "radial-gradient(circle, rgba(124,90,247,0.1), transparent 70%)" }} />

      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-icon">🎮</div>
          <span className="logo-text">GameVerse</span>
        </div>

        {mode === "login" && (
          <>
            <h2 className="auth-title">Welcome Back</h2>
            <p className="auth-subtitle">Sign in to your account</p>
          </>
        )}
        {mode === "register" && (
          <>
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-subtitle">Join GameVerse today</p>
          </>
        )}
        {mode === "forgot" && (
          <>
            <h2 className="auth-title">Forgot Password</h2>
            <p className="auth-subtitle">We'll send a reset link to your email</p>
          </>
        )}

        {error && <div className="auth-error">⚠ {error}</div>}
        {success && <div className="auth-success">✓ {success}</div>}

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">Username</label>
              <input className="form-input" value={form.displayName} onChange={set("displayName")} placeholder="Enter your username" />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" required />
          </div>

          {mode !== "forgot" && (
            <div className="form-group">
              <label className="form-label">
                Password
                {mode === "login" && (
                  <span className="forgot-link" onClick={() => { setMode("forgot"); setError(""); }}>
                    Forgot Password?
                  </span>
                )}
              </label>
              <input className="form-input" type="password" value={form.password} onChange={set("password")} placeholder="Enter your password" required />
            </div>
          )}

          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="form-input" type="password" value={form.confirm} onChange={set("confirm")} placeholder="Confirm your password" required />
            </div>
          )}

          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading}
            style={{ width: "100%", justifyContent: "center", marginTop: 4 }}
          >
            {loading ? "Loading..." : mode === "login" ? "Login" : mode === "register" ? "Create Account" : "Send Reset Link"}
          </button>
        </form>

        {mode !== "forgot" && (
          <>
            <div className="auth-divider">Or continue with</div>
            <button className="btn-google" onClick={handleGoogle} disabled={loading}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          </>
        )}

        <div className="auth-switch">
          {mode === "login" && <>Don't have an account? <a onClick={() => { setMode("register"); setError(""); }}>Register</a></>}
          {mode === "register" && <>Already have an account? <a onClick={() => { setMode("login"); setError(""); }}>Login</a></>}
          {mode === "forgot" && <>Remember your password? <a onClick={() => { setMode("login"); setError(""); }}>Back to Login</a></>}
        </div>
      </div>
    </div>
  );
}

function friendlyError(msg = "") {
  if (msg.includes("user-not-found") || msg.includes("wrong-password") || msg.includes("invalid-credential"))
    return "Invalid email or password";
  if (msg.includes("email-already-in-use")) return "An account with this email already exists";
  if (msg.includes("weak-password")) return "Password must be at least 6 characters";
  if (msg.includes("invalid-email")) return "Please enter a valid email address";
  if (msg.includes("popup-closed")) return "Sign-in popup was closed. Please try again.";
  if (msg.includes("network-request-failed")) return "Network error. Check your connection.";
  return msg;
}
