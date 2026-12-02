"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "ORD-CONFIRMED";
  const sessionId = searchParams.get("session_id") || "";
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (!sessionId && !orderId) return;
    fetch("/api/checkout", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "verify", sessionId, orderId }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.paid) setVerified(true);
      })
      .catch(() => {});
  }, [sessionId, orderId]);

  return (
    <>
      <Header />
      <main className="auth-page">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <FiCheckCircle size={48} style={{ color: "#16a34a", margin: "0 auto 14px" }} />
          <p className="auth-eyebrow">ORDER CONFIRMED</p>
          <h1 className="auth-title">Thank You!</h1>
          <p style={{ fontSize: 14, color: "#555", marginBottom: 18 }}>
            Your order <strong>{orderId}</strong>{" "}
            {verified ? "payment has been verified and confirmed." : "has been placed and saved."} Expect
            your 24 hour UAE delivery soon.
          </p>
          <Link href="/all-products" className="auth-submit-btn pd-card-link-btn" style={{ paddingTop: 12 }}>
            Continue Shopping
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="admin-loading">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
