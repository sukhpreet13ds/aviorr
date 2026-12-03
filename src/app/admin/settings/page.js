"use client";

import { useState } from "react";
import { FiMail } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";

export default function AdminSettingsPage() {
  const [adminEmail, setAdminEmail] = useState("aviorr@gmail.com");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [offerSubject, setOfferSubject] = useState("");
  const [offerBody, setOfferBody] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleSaveCredentials = (e) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      showToast("Passwords do not match.");
      return;
    }
    setNewPassword("");
    setConfirmPassword("");
    showToast("Admin credentials updated (ready for backend).");
  };

  return (
    <AdminShell title="Admin Setting">
      {toast && <div className="admin-toast-popup">{toast}</div>}

      <form className="admin-form-card" onSubmit={handleSaveCredentials}>
        <h2>Admin Credentials</h2>
        <div className="auth-field">
          <label htmlFor="as-email">Admin Email</label>
          <input
            id="as-email"
            type="email"
            required
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
          />
        </div>
        <div className="admin-form-grid-2">
          <div className="auth-field">
            <label htmlFor="as-pass">New Password</label>
            <input
              id="as-pass"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
            />
          </div>
          <div className="auth-field">
            <label htmlFor="as-cpass">Confirm Password</label>
            <input
              id="as-cpass"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
            />
          </div>
        </div>
        <button type="submit" className="auth-submit-btn admin-save-product-btn">
          Update Admin Account
        </button>
      </form>

      <form
        className="admin-form-card"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!emailNotifications) {
            showToast("Enable customer email notifications first.");
            return;
          }
          try {
            const res = await fetch("/api/broadcast", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                subject: offerSubject,
                message: offerBody,
              }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to send");
            setOfferSubject("");
            setOfferBody("");
            showToast(data.message || "Customer email notification sent via Brevo.");
          } catch (err) {
            showToast(err.message || "Failed to send broadcast emails.");
          }
        }}
      >
        <h2>Customer Email Notifications</h2>
        <label className="admin-toggle-card">
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={(e) => setEmailNotifications(e.target.checked)}
          />
          <span>Enable Automated Offer Email Notifications to Customers</span>
        </label>

        <div className="auth-field">
          <label htmlFor="as-notif-subj">Broadcast Offer Subject</label>
          <input
            id="as-notif-subj"
            type="text"
            required
            value={offerSubject}
            onChange={(e) => setOfferSubject(e.target.value)}
            placeholder="e.g. New UAE Exclusive Offer!"
          />
        </div>
        <div className="auth-field">
          <label htmlFor="as-notif-body">Message</label>
          <textarea
            id="as-notif-body"
            rows={3}
            required
            value={offerBody}
            onChange={(e) => setOfferBody(e.target.value)}
            placeholder="Write offer message for customer emails..."
          />
        </div>

        <button type="submit" className="admin-primary-btn" style={{ width: "fit-content" }}>
          <FiMail size={15} />
          <span>Send Offers via Email</span>
        </button>
      </form>
    </AdminShell>
  );
}
