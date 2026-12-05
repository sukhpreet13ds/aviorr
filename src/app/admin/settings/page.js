"use client";

import { useEffect, useState } from "react";
import { FiKey, FiMail } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import PasswordInput from "@/components/PasswordInput";

export default function AdminSettingsPage() {
  const [adminEmail, setAdminEmail] = useState("aviorr@gmail.com");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [offerSubject, setOfferSubject] = useState("");
  const [offerBody, setOfferBody] = useState("");
  const [stripePubKey, setStripePubKey] = useState("");
  const [stripeSecretKey, setStripeSecretKey] = useState("");
  const [stripeSecretMask, setStripeSecretMask] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch("/api/stripe-settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.publishableKey) setStripePubKey(d.publishableKey);
        if (d.secretKeyMasked) setStripeSecretMask(d.secretKeyMasked);
      })
      .catch(() => {});
  }, []);

  const handleSaveStripeKeys = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/stripe-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          publishableKey: stripePubKey,
          secretKey: stripeSecretKey,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save Stripe keys");
      if (data.secretKeyMasked) setStripeSecretMask(data.secretKeyMasked);
      setStripeSecretKey("");
      showToast(data.message || "Stripe keys updated!");
    } catch (err) {
      showToast(err.message || "Failed to save Stripe keys.");
    }
  };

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
            <PasswordInput
              id="as-pass"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
            />
          </div>
          <div className="auth-field">
            <label htmlFor="as-cpass">Confirm Password</label>
            <PasswordInput
              id="as-cpass"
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

      <form className="admin-form-card" onSubmit={handleSaveStripeKeys}>
        <h2>Stripe Payment Keys (Test / Live)</h2>
        <div className="auth-field">
          <label htmlFor="as-stripe-pk">Stripe Publishable Key</label>
          <input
            id="as-stripe-pk"
            type="text"
            required
            value={stripePubKey}
            onChange={(e) => setStripePubKey(e.target.value)}
            placeholder="pk_test_... or pk_live_..."
          />
        </div>
        <div className="auth-field">
          <label htmlFor="as-stripe-sk">
            Stripe Secret Key {stripeSecretMask ? `(Current: ${stripeSecretMask})` : ""}
          </label>
          <PasswordInput
            id="as-stripe-sk"
            value={stripeSecretKey}
            onChange={(e) => setStripeSecretKey(e.target.value)}
            placeholder="Enter new sk_test_... or sk_live_... (leave blank to keep current)"
          />
        </div>
        <button type="submit" className="admin-primary-btn" style={{ width: "fit-content" }}>
          <FiKey size={15} />
          <span>Save Stripe Keys</span>
        </button>
      </form>
    </AdminShell>
  );
}
