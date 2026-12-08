"use client";

import { useEffect, useState } from "react";
import { FiMoreHorizontal, FiSearch, FiStar, FiX } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { fetchProducts } from "@/lib/api";

export default function AdminRatingsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts().then((list) => {
      setProducts(
        (Array.isArray(list) ? list : []).filter(
          (p) => (Array.isArray(p.reviews) && p.reviews.length > 0) || (Number(p.reviewCount) || 0) > 0
        )
      );
    });
  }, []);

  const filtered = products.filter(
    (p) =>
      !search.trim() ||
      (p.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.id || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell title="Product Ratings">
      <div className="admin-table-card">
        <div className="admin-list-toolbar">
          <div className="admin-search-box">
            <FiSearch size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search rated products..."
            />
          </div>
          <span style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>
            Rated Products: {products.length}
          </span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Product ID</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Avg Rating</th>
                <th>Total Ratings</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: "center", padding: "28px" }}>
                    No user ratings submitted yet.
                  </td>
                </tr>
              ) : (
                filtered.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="admin-clickable-row"
                    onClick={() => setSelectedProduct(item)}
                  >
                    <td>{idx + 1}</td>
                    <td><strong>{item.id.toUpperCase()}</strong></td>
                    <td>
                      <img src={item.image} alt={item.name} className="admin-table-thumb" />
                    </td>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                        <FiStar size={14} style={{ color: "#f59e0b", fill: "#f59e0b" }} />
                        <strong>{item.rating}</strong>
                      </span>
                    </td>
                    <td>{item.reviewCount ?? (item.reviews?.length || 0)}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-icon-btn"
                        aria-label="View rating details"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(item);
                        }}
                      >
                        <FiMoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedProduct && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="admin-modal-card" style={{ maxWidth: 680 }} onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-head">
              <h3>{selectedProduct.name} — User Ratings ({selectedProduct.reviews?.length || 0})</h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setSelectedProduct(null)}
              >
                <FiX size={16} />
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Stars</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedProduct.reviews || []).map((rev) => (
                    <tr key={rev.id}>
                      <td><strong>{rev.userName}</strong></td>
                      <td>{rev.userEmail}</td>
                      <td>{"★".repeat(rev.stars)}{"☆".repeat(5 - rev.stars)} ({rev.stars})</td>
                      <td>{rev.message || "—"}</td>
                      <td>{rev.date || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
