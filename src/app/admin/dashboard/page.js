"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  FiBox,
  FiDollarSign,
  FiShoppingBag,
  FiUsers,
} from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";
import { fetchProducts } from "@/lib/api";

const OFFER_COLORS = ["#111111", "#A65F45", "#DFA080", "#94a3b8"];

export default function AdminDashboardPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [promocodes, setPromocodes] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
    fetch("/api/orders", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []))
      .catch(() => {});
    fetch("/api/auth", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setCustomers(d.customers || []))
      .catch(() => {});
    fetch("/api/promocodes", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setPromocodes(Array.isArray(d.promocodes) ? d.promocodes : []))
      .catch(() => {});
  }, []);

  const isPaidOrder = (o) =>
    o.paymentStatus === "Paid" || (o.payment || "").includes("Paid");

  const paidOrders = orders.filter(isPaidOrder);
  const totalRevenue = paidOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const totalStock = products.reduce((s, p) => s + (Number(p.stock) || 0), 0);

  const stockData = products.map((p) => ({
    name: p.name,
    stock: Number(p.stock) || 0,
    sold: Number(p.soldQty) || 0,
  }));

  const priceRatingData = products.map((p) => ({
    product: p.name,
    price: Number(p.price) || 0,
  }));

  const categoryCounts = products.reduce((acc, p) => {
    const cat = p.category || "Uncategorized";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  const categoryPieData = Object.entries(categoryCounts).map(([name, value]) => ({
    name,
    value,
  }));

  const salesChartData =
    paidOrders.length > 0
      ? paidOrders.map((o) => ({
          label: o.id,
          sales: Number(o.total) || 0,
          orders: 1,
        }))
      : [{ label: "No Paid Orders Yet", sales: 0, orders: 0 }];

  const trafficData = [
    { label: "Products", count: products.length },
    { label: "Active", count: products.filter((p) => p.status === "Active").length },
    { label: "Customers", count: customers.length },
    { label: "Paid Orders", count: paidOrders.length },
    { label: "Pending/Cancelled", count: orders.length - paidOrders.length },
  ];

  const profitData = [
    {
      label: "Current",
      revenue: totalRevenue,
      inventoryValue: products.reduce(
        (s, p) => s + (Number(p.price) || 0) * (Number(p.stock) || 0),
        0
      ),
    },
  ];

  const promoOrdersCount = paidOrders.filter((o) => Boolean(o.promocode)).length;
  const nonPromoOrdersCount = paidOrders.length - promoOrdersCount;
  const promoUsersCount = customers.filter((c) => Boolean(c.promocodeUsed)).length;

  const promoChartData =
    promocodes.length > 0
      ? promocodes.map((p) => ({
          code: p.code,
          usersUsed: Number(p.usedCount) || 0,
          purchases: paidOrders.filter(
            (o) => String(o.promocode || "").toUpperCase() === String(p.code || "").toUpperCase()
          ).length,
          limit: Number(p.maxUses) || 0,
        }))
      : [
          {
            code: "With Promo",
            usersUsed: promoUsersCount,
            purchases: promoOrdersCount,
            limit: 0,
          },
          {
            code: "No Promo",
            usersUsed: Math.max(0, customers.length - promoUsersCount),
            purchases: nonPromoOrdersCount,
            limit: 0,
          },
        ];

  return (
    <AdminShell title="Dashboard">
      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-icon">
            <FiDollarSign size={20} />
          </div>
          <div>
            <span>Total Revenue</span>
            <strong>AED {totalRevenue.toLocaleString("en-AE")}</strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-icon">
            <FiShoppingBag size={20} />
          </div>
          <div>
            <span>Paid Orders</span>
            <strong>{paidOrders.length}</strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-icon">
            <FiUsers size={20} />
          </div>
          <div>
            <span>Registered Customers</span>
            <strong>{customers.length}</strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-icon">
            <FiBox size={20} />
          </div>
          <div>
            <span>Total Products ({totalStock} Stock)</span>
            <strong>{products.length}</strong>
          </div>
        </div>
      </section>

      <section className="admin-charts-grid">
        <div className="admin-chart-card">
          <h3>Sales &amp; Orders Overview</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <AreaChart data={salesChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="sales"
                  name="Sales (AED)"
                  stroke="#A65F45"
                  strokeWidth={2.5}
                  fill="#DFA080"
                  fillOpacity={0.25}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-chart-card">
          <h3>Stock Quantity by Product</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <BarChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar dataKey="stock" name="In Stock" fill="#111111" radius={[6, 6, 0, 0]} />
                <Bar dataKey="sold" name="Sold" fill="#DFA080" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-chart-card">
          <h3>Product Pricing (AED)</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <BarChart data={priceRatingData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis
                  type="category"
                  dataKey="product"
                  stroke="#64748b"
                  fontSize={11}
                  width={105}
                />
                <Tooltip />
                <Bar dataKey="price" name="Price (AED)" fill="#A65F45" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-chart-card">
          <h3>Store Summary</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <LineChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  name="Count"
                  stroke="#111111"
                  strokeWidth={2.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-chart-card">
          <h3>Products by Category</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <PieChart>
                <Pie
                  data={
                    categoryPieData.length > 0
                      ? categoryPieData
                      : [{ name: "No Products", value: 1 }]
                  }
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={3}
                >
                  {(categoryPieData.length > 0
                    ? categoryPieData
                    : [{ name: "No Products", value: 1 }]
                  ).map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={OFFER_COLORS[idx % OFFER_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-chart-card">
          <h3>Revenue vs Inventory Value (AED)</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <BarChart data={profitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" name="Revenue" fill="#16a34a" radius={[6, 6, 0, 0]} />
                <Bar
                  dataKey="inventoryValue"
                  name="Inventory Value"
                  fill="#111111"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-chart-card">
          <h3>
            Promocode Analytics ({promoUsersCount} Users · {promoOrdersCount} Promo /{" "}
            {nonPromoOrdersCount} Regular Purchases)
          </h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <BarChart data={promoChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="code" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="usersUsed"
                  name="Customers Used"
                  fill="#A65F45"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="purchases"
                  name="Paid Purchases"
                  fill="#16a34a"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="limit"
                  name="Customer Limit"
                  fill="#94a3b8"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
