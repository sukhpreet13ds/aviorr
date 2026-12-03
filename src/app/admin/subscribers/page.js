"use client";

import { useEffect, useState } from "react";
import { FiSearch, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";

export default function AdminSubscribersPage() {
  const [subscribers, setSubscribers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/newsletter", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setSubscribers(d.subscribers || []))
      .catch(() => setSubscribers([]));
  }, []);

  const handleDelete = async (id) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
    await fetch(`/api/newsletter?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    }).catch(() => {});
  };

  const filtered = subscribers.filter(
    (s) =>
      !search.trim() ||
      (s.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (s.id || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell title="Newsletter Subscribers">
      <div className="admin-table-card">
        <div className="admin-list-toolbar">
          <div className="admin-search-box">
            <FiSearch size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subscriber email..."
            />
          </div>
          <span style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>
            Total Subscribers: {subscribers.length}
          </span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Subscriber ID</th>
                <th>Email</th>
                <th>Source</th>
                <th>Subscribed Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "28px" }}>
                    No newsletter subscribers yet.
                  </td>
                </tr>
              ) : (
                filtered.map((sub, idx) => (
                  <tr key={sub.id}>
                    <td>{idx + 1}</td>
                    <td>
                      <strong>{sub.id}</strong>
                    </td>
                    <td>{sub.email}</td>
                    <td>{sub.source || "Footer Newsletter"}</td>
                    <td>{sub.subscribedAt || "—"}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-icon-btn danger"
                        aria-label="Remove subscriber"
                        onClick={() => handleDelete(sub.id)}
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
