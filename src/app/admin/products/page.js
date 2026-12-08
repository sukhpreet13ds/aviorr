"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiEdit2, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";
import { deleteProduct, fetchProducts } from "@/lib/api";

export default function AdminProductsPage() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    fetchProducts().then(setRows);
  }, []);

  const filtered = rows.filter((r) => {
    const matchesSearch =
      !search.trim() ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "ALL" || (r.status || "Active").toUpperCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = async (id) => {
    await deleteProduct(id);
    setRows((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <AdminShell title="Product List">
      <div className="admin-table-card">
        <div className="admin-list-toolbar">
          <div className="admin-search-box">
            <FiSearch size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or ID..."
              aria-label="Search products"
            />
          </div>

          <div className="admin-toolbar-right">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="admin-filter-select"
              aria-label="Filter by status"
            >
              <option value="ALL">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="DRAFT">Draft</option>
            </select>

            <Link href="/admin/products/add" className="admin-primary-btn">
              <FiPlus size={16} />
              <span>Add Product</span>
            </Link>
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Product ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Rating</th>
                <th>Category</th>
                <th>Price</th>
                <th>Line-Through Price</th>
                <th>Stock Value</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={11} style={{ textAlign: "center", padding: "28px" }}>
                    No products uploaded yet. Click &ldquo;Add Product&rdquo; to upload one.
                  </td>
                </tr>
              ) : (
                filtered.map((item, idx) => (
                  <tr key={item.id}>
                    <td>{idx + 1}</td>
                    <td>{item.id.toUpperCase()}</td>
                    <td>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="admin-table-thumb"
                      />
                    </td>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td>
                      {(Number(item.reviewCount) || item.reviews?.length || 0) > 0
                        ? `★ ${item.rating} (${item.reviewCount ?? item.reviews?.length})`
                        : "—"}
                    </td>
                    <td>{item.category || "Fragrances"}</td>
                    <td>{formatINR(item.price)}</td>
                    <td className="admin-strike-cell">{formatINR(item.originalPrice)}</td>
                    <td>{item.stock ?? 50}</td>
                    <td>
                      <span
                        className={`admin-status-pill ${
                          item.status === "Active" ? "is-active" : "is-draft"
                        }`}
                      >
                        {item.status || "Active"}
                      </span>
                    </td>
                    <td>
                      <div className="admin-action-icons">
                        <Link
                          href={`/admin/products/add?id=${encodeURIComponent(item.id)}`}
                          className="admin-icon-btn"
                          aria-label={`Edit ${item.name}`}
                        >
                          <FiEdit2 size={15} />
                        </Link>
                        <button
                          type="button"
                          className="admin-icon-btn is-danger"
                          aria-label={`Delete ${item.name}`}
                          onClick={() => handleDelete(item.id)}
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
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
