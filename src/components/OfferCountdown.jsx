"use client";

import { useEffect, useState } from "react";
import { FiClock } from "react-icons/fi";

function getRemaining(endsAt) {
  if (!endsAt) return null;
  const target = new Date(endsAt).getTime();
  if (!Number.isFinite(target)) return null;
  const diff = target - Date.now();
  if (diff <= 0) return null;

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function OfferCountdown({ endsAt, variant = "card" }) {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const tick = () => setRemaining(getRemaining(endsAt));
    const initTimer = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
  }, [endsAt]);

  if (!remaining) return null;

  const isDetail = variant === "detail";

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: isDetail ? "6px 12px" : "4px 10px",
        borderRadius: "999px",
        background: "#fff7ed",
        border: "1px solid #fed7aa",
        color: "#c2410c",
        fontSize: isDetail ? "12px" : "11px",
        fontWeight: 600,
        marginTop: isDetail ? "8px" : "6px",
        marginBottom: isDetail ? "4px" : "6px",
        width: "fit-content",
      }}
    >
      <FiClock size={isDetail ? 13 : 12} />
      <span>
        Ends in {pad(remaining.days)}d : {pad(remaining.hours)}h :{" "}
        {pad(remaining.minutes)}m : {pad(remaining.seconds)}s
      </span>
    </div>
  );
}
