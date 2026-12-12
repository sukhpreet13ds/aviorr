"use client";

import { useEffect, useState } from "react";
import { FiMoreHorizontal, FiSearch, FiX } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    fetch("/api/auth", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setCustomers(d.customers || []))
      .catch(() => setCustomers([]));
    fetch("/api/orders", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setOrders(Array.isArray(d.orders) ? d.orders : []))
      .catch(() => setOrders([]));
  }, []);

  const filtered = customers.filter(
    (c) =>
      !search.trim() ||
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      (c.email || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell title="Customers">
      <div className="admin-table-card">
        <div className="admin-list-toolbar">
          <div className="admin-search-box">
            <FiSearch size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
            />
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Account Type</th>
                <th>City</th>
                <th>Orders</th>
                <th>Promocode</th>
                <th>Payment Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: "center", padding: "28px" }}>
                    No registered customers yet.
                  </td>
                </tr>
              ) : (
                filtered.map((cust, idx) => {
                  const accType =
                    cust.accountType ||
                    (cust.verified || cust.password ? "Registered" : "Guest");
                  const paySt = cust.paymentStatus || (cust.ordersCount > 0 ? "Paid" : "Registered");
                  const badgeStyle =
                    paySt === "Paid"
                      ? { background: "#dcfce7", color: "#15803d" }
                      : paySt === "Cancelled"
                      ? { background: "#fee2e2", color: "#b91c1c" }
                      : paySt === "Pending"
                      ? { background: "#fef3c7", color: "#b45309" }
                      : { background: "#f3f4f6", color: "#4b5563" };
                  return (
                    <tr
                      key={cust.id}
                      className="admin-clickable-row"
                      onClick={() => setSelectedCustomer(cust)}
                    >
                      <td>{idx + 1}</td>
                      <td>
                        <strong>
                          {cust.firstName} {cust.lastName}
                        </strong>
                      </td>
                      <td>{cust.email}</td>
                      <td>
                        <span
                          style={{
                            padding: "3px 10px",
                            borderRadius: "999px",
                            fontSize: "11px",
                            fontWeight: 600,
                            display: "inline-block",
                            background: accType === "Registered" ? "#dbeafe" : "#f3f4f6",
                            color: accType === "Registered" ? "#1d4ed8" : "#4b5563",
                          }}
                        >
                          {accType}
                        </span>
                      </td>
                      <td>{cust.city || "—"}</td>
                      <td>{cust.ordersCount ?? 0}</td>
                      <td>
                        {cust.promocodeUsed && cust.promocode ? (
                          <span
                            style={{
                              padding: "3px 10px",
                              borderRadius: "999px",
                              fontSize: "11px",
                              fontWeight: 600,
                              display: "inline-block",
                              background: "#dcfce7",
                              color: "#15803d",
                            }}
                          >
                            Yes ({cust.promocode})
                          </span>
                        ) : (
                          <span
                            style={{
                              padding: "3px 10px",
                              borderRadius: "999px",
                              fontSize: "11px",
                              fontWeight: 600,
                              display: "inline-block",
                              background: "#f3f4f6",
                              color: "#4b5563",
                            }}
                          >
                            No
                          </span>
                        )}
                      </td>
                      <td>
                        <span
                          style={{
                            ...badgeStyle,
                            padding: "3px 10px",
                            borderRadius: "999px",
                            fontSize: "11px",
                            fontWeight: 600,
                            display: "inline-block",
                          }}
                        >
                          {paySt}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-icon-btn"
                          aria-label="View customer details"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCustomer(cust);
                          }}
                        >
                          <FiMoreHorizontal size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedCustomer && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setSelectedCustomer(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="admin-modal-card"
            style={{ maxWidth: "740px", width: "95%" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-head">
              <h3>
                {selectedCustomer.firstName} {selectedCustomer.lastName}
              </h3>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setSelectedCustomer(null)}
              >
                <FiX size={16} />
              </button>
            </div>

            <div className="admin-modal-details">
              <p><strong>Customer ID:</strong> {selectedCustomer.id}</p>
              <p><strong>Email:</strong> {selectedCustomer.email}</p>
              <p><strong>Phone:</strong> {selectedCustomer.countryCode} {selectedCustomer.phone}</p>
              <p><strong>Country:</strong> {selectedCustomer.country}</p>
              <p><strong>City:</strong> {selectedCustomer.city}</p>
              <p><strong>Zip Code:</strong> {selectedCustomer.zipCode}</p>
              <p><strong>Full Address:</strong> {selectedCustomer.fullAddress}</p>
              <p><strong>Account Type:</strong> {selectedCustomer.accountType || (selectedCustomer.verified || selectedCustomer.password ? "Registered" : "Guest")}</p>
              <p><strong>Payment Status:</strong> {selectedCustomer.paymentStatus || "Registered"}</p>
              <p><strong>Total Orders:</strong> {selectedCustomer.ordersCount ?? 0}</p>
              <p><strong>Total Spent:</strong> {formatINR(selectedCustomer.totalSpent ?? 0)}</p>
              <p>
                <strong>Promocode:</strong>{" "}
                {(() => {
                  const custEmail = String(selectedCustomer.email || "").trim().toLowerCase();
                  const usedCodes = Array.from(
                    new Set(
                      orders
                        .filter(
                          (o) =>
                            String(o.email || "").trim().toLowerCase() === custEmail &&
                            o.promocode
                        )
                        .map((o) => o.promocode)
                    )
                  );
                  if (usedCodes.length > 0) return `Yes (${usedCodes.join(", ")})`;
                  return selectedCustomer.promocodeUsed && selectedCustomer.promocode
                    ? `Yes (${selectedCustomer.promocode})`
                    : "No";
                })()}
              </p>
            </div>

            {(() => {
              const custEmail = String(selectedCustomer.email || "").trim().toLowerCase();
              const custOrders = orders.filter(
                (o) => String(o.email || "").trim().toLowerCase() === custEmail
              );
              const withPromo = custOrders.filter((o) => Boolean(o.promocode));
              const withoutPromo = custOrders.filter((o) => !o.promocode);
              return (
                <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid #e2e8f0" }}>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: 12,
                        fontWeight: 600,
                        background: "#dcfce7",
                        color: "#15803d",
                      }}
                    >
                      With Promocode: {withPromo.length}
                    </span>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: 12,
                        fontWeight: 600,
                        background: "#f3f4f6",
                        color: "#4b5563",
                      }}
                    >
                      Without Promocode: {withoutPromo.length}
                    </span>
                  </div>

                  {custOrders.length === 0 ? (
                    <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
                      No orders placed by this customer yet.
                    </p>
                  ) : (
                    <div className="admin-table-wrap" style={{ overflowX: "auto" }}>
                      <table className="admin-table" style={{ minWidth: "580px" }}>
                        <thead>
                          <tr>
                            <th>Order ID</th>
                            <th>Date</th>
                            <th>Products</th>
                            <th>Amount</th>
                            <th>Promocode</th>
                          </tr>
                        </thead>
                        <tbody>
                          {custOrders.map((ord) => (
                            <tr key={ord.id}>
                              <td><strong>{ord.id}</strong></td>
                              <td>{ord.date || "—"}</td>
                              <td>{ord.items}</td>
                              <td>{formatINR(ord.total || 0)}</td>
                              <td>
                                {ord.promocode ? (
                                  <span
                                    style={{
                                      padding: "2px 8px",
                                      borderRadius: "999px",
                                      fontSize: 11,
                                      fontWeight: 600,
                                      background: "#dcfce7",
                                      color: "#15803d",
                                    }}
                                  >
                                    {ord.promocode}
                                    {ord.discountAmount
                                      ? ` (-${formatINR(ord.discountAmount)})`
                                      : ""}
                                  </span>
                                ) : (
                                  <span
                                    style={{
                                      padding: "2px 8px",
                                      borderRadius: "999px",
                                      fontSize: 11,
                                      fontWeight: 600,
                                      background: "#f3f4f6",
                                      color: "#4b5563",
                                    }}
                                  >
                                    No Promocode
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
