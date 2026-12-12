"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FiBox,
  FiChevronDown,
  FiChevronRight,
  FiGlobe,
  FiGrid,
  FiLogOut,
  FiMail,
  FiMenu,
  FiPercent,
  FiRotateCcw,
  FiSettings,
  FiShoppingCart,
  FiStar,
  FiTag,
  FiUsers,
  FiX,
} from "react-icons/fi";

export default function AdminShell({ title, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(
    pathname.startsWith("/admin/products") ||
      pathname.startsWith("/admin/categories") ||
      pathname.startsWith("/admin/stock")
  );

  useEffect(() => {
    fetch("/api/auth?check=admin", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (!d?.authenticated) {
          try {
            localStorage.removeItem("aviorr_admin_auth");
          } catch {
            // ignore
          }
          router.replace("/admin/login");
        } else {
          setAuthorized(true);
        }
      })
      .catch(() => {
        router.replace("/admin/login");
      });
  }, [router]);

  const handleLogout = async () => {
    try {
      localStorage.removeItem("aviorr_admin_auth");
      await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "admin_logout" }),
      });
    } catch {
      // ignore
    }
    router.push("/admin/login");
  };

  if (!authorized) {
    return <div className="admin-loading">Loading Admin...</div>;
  }

  return (
    <div className={`admin-layout ${sidebarOpen ? "" : "is-collapsed"}`}>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="admin-mobile-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside className={`admin-sidebar ${mobileOpen ? "is-mobile-open" : ""}`}>
        <div className="admin-sidebar-head">
          <Link href="/admin/dashboard" className="admin-brand-link">
            <img
              src="/assets/aviorr1.png"
              alt="Aviorr"
              className="admin-brand-logo"
            />
          </Link>
          <button
            type="button"
            className="admin-mobile-close-btn"
            aria-label="Close sidebar"
            onClick={() => setMobileOpen(false)}
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="admin-nav" aria-label="Admin navigation">
          <Link
            href="/admin/dashboard"
            className={`admin-nav-item ${
              pathname === "/admin/dashboard" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiGrid size={17} />
            <span>Dashboard</span>
          </Link>

          {/* Products Dropdown */}
          <div className="admin-nav-group">
            <button
              type="button"
              className={`admin-nav-item admin-nav-toggle ${
                pathname.startsWith("/admin/products") ||
                pathname.startsWith("/admin/categories") ||
                pathname.startsWith("/admin/stock")
                  ? "is-active"
                  : ""
              }`}
              onClick={() => setProductsOpen((o) => !o)}
              aria-expanded={productsOpen}
            >
              <span className="admin-nav-left">
                <FiBox size={17} />
                <span>Products</span>
              </span>
              {productsOpen ? <FiChevronDown size={15} /> : <FiChevronRight size={15} />}
            </button>

            {productsOpen && (
              <div className="admin-nav-sub">
                <Link
                  href="/admin/products"
                  className={`admin-sub-item ${
                    pathname === "/admin/products" ? "is-active" : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  Product List
                </Link>
                <Link
                  href="/admin/products/add"
                  className={`admin-sub-item ${
                    pathname === "/admin/products/add" ? "is-active" : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  Add Product
                </Link>
                <Link
                  href="/admin/products/status"
                  className={`admin-sub-item ${
                    pathname === "/admin/products/status" ? "is-active" : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  Active/Draft
                </Link>
                <Link
                  href="/admin/categories"
                  className={`admin-sub-item ${
                    pathname === "/admin/categories" ? "is-active" : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  Categories
                </Link>
                <Link
                  href="/admin/stock"
                  className={`admin-sub-item ${
                    pathname === "/admin/stock" ? "is-active" : ""
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  Stock
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/admin/orders"
            className={`admin-nav-item ${
              pathname === "/admin/orders" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiShoppingCart size={17} />
            <span>Orders</span>
          </Link>

          <Link
            href="/admin/returns"
            className={`admin-nav-item ${
              pathname === "/admin/returns" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiRotateCcw size={17} />
            <span>Return Orders</span>
          </Link>

          <Link
            href="/admin/customers"
            className={`admin-nav-item ${
              pathname === "/admin/customers" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiUsers size={17} />
            <span>Customers</span>
          </Link>

          <Link
            href="/admin/subscribers"
            className={`admin-nav-item ${
              pathname === "/admin/subscribers" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiMail size={17} />
            <span>Subscribers</span>
          </Link>

          <Link
            href="/admin/offers"
            className={`admin-nav-item ${
              pathname === "/admin/offers" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiTag size={17} />
            <span>Offers</span>
          </Link>

          <Link
            href="/admin/promocodes"
            className={`admin-nav-item ${
              pathname === "/admin/promocodes" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiPercent size={17} />
            <span>Promocodes</span>
          </Link>

          <Link
            href="/admin/ratings"
            className={`admin-nav-item ${
              pathname === "/admin/ratings" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiStar size={17} />
            <span>Ratings</span>
          </Link>

          <Link
            href="/admin/website-settings"
            className={`admin-nav-item ${
              pathname === "/admin/website-settings" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiGlobe size={17} />
            <span>Website Setting</span>
          </Link>

          <Link
            href="/admin/settings"
            className={`admin-nav-item ${
              pathname === "/admin/settings" ? "is-active" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <FiSettings size={17} />
            <span>Admin Setting</span>
          </Link>
        </nav>

        <div className="admin-sidebar-foot">
          <button type="button" className="admin-logout-btn" onClick={handleLogout}>
            <FiLogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-toggle-btn admin-desktop-toggle"
              aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
              onClick={() => setSidebarOpen((o) => !o)}
            >
              {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>

            <button
              type="button"
              className="admin-toggle-btn admin-mobile-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>

            <h1 className="admin-page-title">{title}</h1>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-user-pill">aviorr@gmail.com</span>
          </div>
        </header>

        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
