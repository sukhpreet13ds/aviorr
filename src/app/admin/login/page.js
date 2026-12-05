"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiLock, FiMail } from "react-icons/fi";
import PasswordInput from "@/components/PasswordInput";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "admin_login",
          email: email.trim(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid admin email or password.");
        setLoading(false);
        return;
      }
      try {
        localStorage.setItem("aviorr_admin_auth", "true");
      } catch {
        // ignore
      }
      router.push("/admin/dashboard");
    } catch {
      setError("Unable to verify admin login. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <img
            src="/assets/aviorr1.png"
            alt="Aviorr"
            className="admin-brand-logo"
          />
        </div>

        <p className="admin-login-eyebrow">ADMIN PORTAL</p>
        <h1 className="admin-login-title">Sign In</h1>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="admin-email">Email</label>
            <div className="admin-input-icon-wrap">
              <FiMail size={16} />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aviorr@gmail.com"
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="admin-password">Password</label>
            <div className="admin-input-icon-wrap">
              <FiLock size={16} />
              <PasswordInput
                id="admin-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
              />
            </div>
          </div>

          <button type="submit" className="auth-submit-btn">
            Login to Dashboard
          </button>
        </form>
      </div>
    </main>
  );
}
