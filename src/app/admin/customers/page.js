"use client";

import { useState } from "react";
import { FiMoreHorizontal, FiSearch, FiX } from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { formatINR } from "@/data/products";

const CUSTOMERS = [
  {
    id: "CUST-101",
    firstName: "Zayd",
    lastName: "Al Maktoum",
    email: "zayd.m@emirates.ae",
    phone: "+971 50 482 1190",
    country: "United Arab Emirates",
    city: "Dubai",
    zipCode: "00000",
    address: "Villa 14, Jumeirah Beach Road, Dubai",
    ordersCount: 4,
    totalSpent: 8496,
  },
  {
    id: "CUST-102",
    firstName: "Aisha",
    lastName: "Al Mansoori",
    email: "aisha.mansoori@ad.ae",
    phone: "+971 55 910 3342",
    country: "United Arab Emirates",
    city: "Abu Dhabi",
    zipCode: "00000",
    address: "Al Bateen Towers, Corniche West, Abu Dhabi",
    ordersCount: 2,
    totalSpent: 4198,
  },
  {
    id: "CUST-103",
    firstName: "Omar",
    lastName: "Hassan",
    email: "omar.hassan@gmail.com",
    phone: "+971 52 773 8821",
    country: "United Arab Emirates",
    city: "Sharjah",
    zipCode: "00000",
    address: "Al Majaz Waterfront, Building 6, Sharjah",
    ordersCount: 1,
    totalSpent: 2598,
  },
];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const filtered = CUSTOMERS.filter(
    (c) =>
      !search.trim() ||
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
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
                <th>City</th>
                <th>Orders</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((cust, idx) => (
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
                  <td>{cust.city}</td>
                  <td>{cust.ordersCount}</td>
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
              ))}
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
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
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
              <p><strong>Phone:</strong> {selectedCustomer.phone}</p>
              <p><strong>Country:</strong> {selectedCustomer.country}</p>
              <p><strong>City:</strong> {selectedCustomer.city}</p>
              <p><strong>Zip Code:</strong> {selectedCustomer.zipCode}</p>
              <p><strong>Full Address:</strong> {selectedCustomer.address}</p>
              <p><strong>Total Orders:</strong> {selectedCustomer.ordersCount}</p>
              <p><strong>Total Spent:</strong> {formatINR(selectedCustomer.totalSpent)}</p>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
