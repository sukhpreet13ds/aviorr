"use client";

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
  FiActivity,
  FiDollarSign,
  FiShoppingBag,
  FiTrendingUp,
} from "react-icons/fi";
import AdminShell from "@/components/Admin/AdminShell";

const SALES_ORDERS_DATA = [
  { month: "Jun", sales: 42000, orders: 145 },
  { month: "Jul", sales: 51500, orders: 178 },
  { month: "Aug", sales: 48900, orders: 162 },
  { month: "Sep", sales: 64200, orders: 215 },
  { month: "Oct", sales: 72800, orders: 248 },
  { month: "Nov", sales: 89400, orders: 312 },
];

const STOCK_DATA = [
  { name: "Apex Prime", stock: 140, reorder: 40 },
  { name: "Midnight Ember", stock: 95, reorder: 40 },
  { name: "White Haven", stock: 62, reorder: 35 },
  { name: "Golden Noir", stock: 118, reorder: 35 },
  { name: "Aviorr Nexo", stock: 48, reorder: 25 },
];

const TOP_SELLING_DATA = [
  { product: "Apex Prime", units: 420 },
  { product: "Midnight Ember", units: 365 },
  { product: "Aviorr Nexo", units: 298 },
  { product: "White Haven", units: 245 },
  { product: "Golden Noir", units: 210 },
];

const TRAFFIC_DATA = [
  { day: "Mon", visitors: 1240, returning: 480 },
  { day: "Tue", visitors: 1580, returning: 620 },
  { day: "Wed", visitors: 1420, returning: 590 },
  { day: "Thu", visitors: 1890, returning: 740 },
  { day: "Fri", visitors: 2350, returning: 960 },
  { day: "Sat", visitors: 2780, returning: 1120 },
  { day: "Sun", visitors: 2490, returning: 980 },
];

const OFFER_SALES_DATA = [
  { name: "Black Friday", value: 44 },
  { name: "Pack of 5", value: 26 },
  { name: "First Order", value: 18 },
  { name: "Regular", value: 12 },
];

const OFFER_COLORS = ["#111111", "#A65F45", "#DFA080", "#94a3b8"];

const PROFIT_LOSS_DATA = [
  { month: "Jun", profit: 18400, expense: 11200 },
  { month: "Jul", profit: 22900, expense: 12800 },
  { month: "Aug", profit: 21100, expense: 12100 },
  { month: "Sep", profit: 28600, expense: 14500 },
  { month: "Oct", profit: 33400, expense: 15900 },
  { month: "Nov", profit: 41800, expense: 17400 },
];

export default function AdminDashboardPage() {
  return (
    <AdminShell title="Dashboard">
      {/* KPI Summary Strip */}
      <section className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-icon">
            <FiDollarSign size={20} />
          </div>
          <div>
            <span>Total Revenue</span>
            <strong>AED 368,800</strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-icon">
            <FiShoppingBag size={20} />
          </div>
          <div>
            <span>Total Orders</span>
            <strong>1,260</strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-icon">
            <FiActivity size={20} />
          </div>
          <div>
            <span>Weekly Traffic</span>
            <strong>13,750</strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <div className="admin-kpi-icon">
            <FiTrendingUp size={20} />
          </div>
          <div>
            <span>Net Profit</span>
            <strong>AED 166,200</strong>
          </div>
        </div>
      </section>

      {/* 6 Recharts Analytics Cards */}
      <section className="admin-charts-grid">
        {/* 1. Sales / Orders */}
        <div className="admin-chart-card">
          <h3>Sales &amp; Orders Overview</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <AreaChart data={SALES_ORDERS_DATA}>
                <defs>
                  <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A65F45" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#A65F45" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="sales"
                  name="Sales (AED)"
                  stroke="#A65F45"
                  strokeWidth={2.5}
                  fill="url(#salesFill)"
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="orders"
                  name="Orders"
                  stroke="#111111"
                  strokeWidth={2}
                  fillOpacity={0}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Stock Quantity */}
        <div className="admin-chart-card">
          <h3>Stock Quantity by Product</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <BarChart data={STOCK_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar dataKey="stock" name="In Stock" fill="#111111" radius={[6, 6, 0, 0]} />
                <Bar dataKey="reorder" name="Min Threshold" fill="#DFA080" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Top Selling Products */}
        <div className="admin-chart-card">
          <h3>Top Selling Products</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <BarChart data={TOP_SELLING_DATA} layout="vertical">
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
                <Bar dataKey="units" name="Units Sold" fill="#A65F45" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 4. User Traffic */}
        <div className="admin-chart-card">
          <h3>User Traffic</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <LineChart data={TRAFFIC_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="visitors"
                  name="Total Visitors"
                  stroke="#111111"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="returning"
                  name="Returning Users"
                  stroke="#C98262"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 5. Offer Sales */}
        <div className="admin-chart-card">
          <h3>Offer Sales Share (%)</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <PieChart>
                <Pie
                  data={OFFER_SALES_DATA}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={3}
                >
                  {OFFER_SALES_DATA.map((entry, idx) => (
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

        {/* 6. Profit / Loss */}
        <div className="admin-chart-card">
          <h3>Profit &amp; Loss (AED)</h3>
          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height={260} debounce={150}>
              <BarChart data={PROFIT_LOSS_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar dataKey="profit" name="Net Profit" fill="#16a34a" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expense" name="Expenses" fill="#dc2626" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
