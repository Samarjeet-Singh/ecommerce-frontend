"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [details, setDetails] = useState({ fullname: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  }

  const passwordStrength = (() => {
    const p = details.password;
    if (!p) return 0;
    let score = 0;
    if (p.length >= 6) score++;
    if (p.length >= 10) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"][passwordStrength];
  const strengthColor = ["", "#ff3b30", "#ff9f0a", "#ffd60a", "#30d158", "#30d158"][passwordStrength];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (details.password !== details.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (details.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullname: details.fullname, password: details.password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Signup failed");

      
      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullname: details.fullname, password: details.password }),
      });

      if (loginRes.ok) {
        await refreshUser();
        router.push("/");
        router.refresh();
      } else {
        router.push("/login");
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="apple-auth-container">
      <div className="apple-auth-box">
        {}
        <div className="apple-auth-logo">
          <svg viewBox="-1.5 0 17 18" className="apple-logo-svg">
            <path d="M8.88 2.05c.57-.73.96-1.65.85-2.58-1.01.04-2.04.59-2.65 1.35-.55.66-.99 1.62-.85 2.53 1.11.08 2.07-.56 2.65-1.3zM9.46 3.12c-1.42 0-2.68.91-3.35.91-.65 0-1.74-.84-2.91-.82-1.51.02-2.91.88-3.68 2.22-1.57 2.72-.4 6.74 1.13 8.94.75 1.08 1.62 2.29 2.8 2.25 1.14-.04 1.58-.74 2.96-.74 1.37 0 1.78.74 2.98.72 1.21-.02 1.98-1.12 2.73-2.22.86-1.26 1.21-2.48 1.23-2.54-.03-.01-2.38-.91-2.41-3.63-.02-2.27 1.85-3.36 1.94-3.41-1.07-1.56-2.73-1.77-3.34-1.84z" />
          </svg>
        </div>

        <h1 className="apple-auth-title">Create your Apple Account</h1>
        <p className="apple-auth-subtitle">One account is all you need to sign in to all our store services.</p>

        {error && (
          <div className="apple-auth-error">
            <span className="apple-error-dot">●</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="apple-auth-form">
          <div className="apple-input-group">
            <input
              type="text"
              name="fullname"
              id="signup-fullname"
              placeholder="Full Name"
              value={details.fullname}
              onChange={handleChange}
              required
              className="apple-flat-input"
              autoComplete="name"
            />
          </div>

          <div className="apple-input-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="signup-password"
              placeholder="Password"
              value={details.password}
              onChange={handleChange}
              required
              className="apple-flat-input"
              autoComplete="new-password"
            />
            <button
              type="button"
              className="apple-flat-eye"
              onClick={() => setShowPassword((v) => !v)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {details.password && (
            <div className="apple-strength-panel">
              <div className="apple-strength-meter">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="apple-strength-cell"
                    style={{ backgroundColor: i <= passwordStrength ? strengthColor : "var(--apple-border)" }}
                  />
                ))}
              </div>
              <span className="apple-strength-text" style={{ color: strengthColor }}>
                Password Strength: {strengthLabel}
              </span>
            </div>
          )}

          <div className="apple-input-group password-group">
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              id="signup-confirm"
              placeholder="Confirm Password"
              value={details.confirmPassword}
              onChange={handleChange}
              required
              className={`apple-flat-input ${
                details.confirmPassword && details.password !== details.confirmPassword
                  ? "apple-input-error"
                  : details.confirmPassword && details.password === details.confirmPassword
                  ? "apple-input-success"
                  : ""
              }`}
              autoComplete="new-password"
            />
            <button
              type="button"
              className="apple-flat-eye"
              onClick={() => setShowConfirm((v) => !v)}
              aria-label="Toggle confirm password visibility"
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
          </div>

          {details.confirmPassword && details.password !== details.confirmPassword && (
            <div className="apple-hint-text apple-hint-err">● Passwords don't match</div>
          )}
          {details.confirmPassword && details.password === details.confirmPassword && details.password && (
            <div className="apple-hint-text apple-hint-ok">● Passwords match</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="apple-flat-button"
          >
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <div className="apple-auth-footer">
          <p className="apple-helper-text">
            Already have an Apple Account? <Link href="/login" className="apple-blue-link">Sign in instead ➔</Link>
          </p>
        </div>
      </div>

      <style>{`
        .apple-auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--apple-bg);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          transition: background-color 0.3s;
          padding: 80px 24px;
          box-sizing: border-box;
        }

        .apple-auth-box {
          width: 100%;
          max-width: 380px;
          text-align: center;
          animation: appleFadeIn 0.5s ease-out;
        }

        @keyframes appleFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .apple-auth-logo {
          margin-bottom: 24px;
          display: flex;
          justify-content: center;
        }

        .apple-logo-svg {
          width: 36px;
          height: auto;
          fill: var(--apple-text);
          transition: fill 0.3s;
        }

        .apple-auth-title {
          font-size: 24px;
          font-weight: 600;
          letter-spacing: -0.015em;
          color: var(--apple-text);
          margin-bottom: 8px;
        }

        .apple-auth-subtitle {
          font-size: 14px;
          line-height: 1.42859;
          color: var(--apple-secondary-text);
          margin-bottom: 32px;
          padding: 0 12px;
        }

        .apple-auth-error {
          font-size: 13px;
          color: #ff3b30;
          background: rgba(255, 59, 48, 0.05);
          border: 1px solid rgba(255, 59, 48, 0.15);
          border-radius: 8px;
          padding: 12px 16px;
          margin-bottom: 24px;
          text-align: left;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .apple-error-dot {
          font-size: 8px;
        }

        .apple-auth-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .apple-input-group {
          position: relative;
          width: 100%;
        }

        .apple-flat-input {
          width: 100%;
          height: 48px;
          padding: 0 16px;
          border-radius: 8px;
          border: 1px solid var(--apple-border);
          background-color: var(--apple-hero-white);
          color: var(--apple-text);
          font-size: 15px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s, background-color 0.3s;
          box-sizing: border-box;
          font-family: inherit;
        }

        .apple-flat-input::placeholder {
          color: var(--apple-secondary-text);
          opacity: 0.6;
        }

        .apple-flat-input:focus {
          border-color: #0071e3;
          box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.15);
        }

        .apple-input-error {
          border-color: #ff3b30 !important;
        }

        .apple-input-success {
          border-color: #30d158 !important;
        }

        .password-group .apple-flat-input {
          padding-right: 60px;
        }

        .apple-flat-eye {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #0071e3;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          padding: 4px;
          opacity: 0.8;
          transition: opacity 0.2s;
        }

        .apple-flat-eye:hover {
          opacity: 1;
        }

        .apple-flat-button {
          width: 100%;
          height: 48px;
          border-radius: 8px;
          border: none;
          background-color: #0071e3;
          color: #ffffff;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.2s, opacity 0.2s;
          margin-top: 16px;
        }

        .apple-flat-button:hover {
          background-color: #0077ed;
        }

        .apple-flat-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .apple-strength-panel {
          text-align: left;
          margin-top: -4px;
        }

        .apple-strength-meter {
          display: flex;
          gap: 4px;
          margin-bottom: 6px;
        }

        .apple-strength-cell {
          flex: 1;
          height: 3px;
          border-radius: 99px;
          background-color: var(--apple-border);
          transition: background-color 0.3s;
        }

        .apple-strength-text {
          font-size: 11px;
          font-weight: 500;
        }

        .apple-hint-text {
          font-size: 12px;
          text-align: left;
          margin-top: -8px;
          padding-left: 4px;
        }

        .apple-hint-err {
          color: #ff3b30;
        }

        .apple-hint-ok {
          color: #30d158;
        }

        .apple-auth-footer {
          margin-top: 40px;
          border-top: 1px solid var(--apple-border);
          padding-top: 24px;
        }

        .apple-helper-text {
          font-size: 13px;
          color: var(--apple-secondary-text);
          margin: 0;
        }

        .apple-blue-link {
          color: #0071e3;
          text-decoration: none;
          font-weight: 500;
        }

        .apple-blue-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
