"use client";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart,
  Users, Package, ArrowRight, Plus
} from "lucide-react";
import Link from "next/link";

const revenueData = [
  { month: "Aug", revenue: 42000, expenses: 28000 },
  { month: "Sep", revenue: 53000, expenses: 31000 },
  { month: "Oct", revenue: 48000, expenses: 29000 },
  { month: "Nov", revenue: 61000, expenses: 35000 },
  { month: "Dec", revenue: 72000, expenses: 38000 },
  { month: "Jan", revenue: 68000, expenses: 36000 },
  { month: "Feb", revenue: 79000, expenses: 41000 },
  { month: "Mar", revenue: 91000, expenses: 44000 },
];

const categoryData = [
  { name: "Electronics", value: 35, color: "#6366F1" },
  { name: "Apparel", value: 25, color: "#06B6D4" },
  { name: "Home & Garden", value: 20, color: "#10B981" },
  { name: "Sports", value: 12, color: "#F59E0B" },
  { name: "Other", value: 8, color: "#8B5CF6" },
];

const recentOrders = [
  { id: "#ORD-8821", customer: "Olivia Carter", product: "MacBook Pro 14\"", amount: "$2,499", status: "completed" },
  { id: "#ORD-8820", customer: "James Thornton", product: "Sony WH-1000XM5", amount: "$349", status: "processing" },
  { id: "#ORD-8819", customer: "Ava Mitchell", product: "iPhone 15 Pro", amount: "$1,199", status: "shipped" },
  { id: "#ORD-8818", customer: "Liam Patterson", product: "Nike Air Max", amount: "$189", status: "completed" },
  { id: "#ORD-8817", customer: "Sophia Jenkins", product: "Dyson V15", amount: "$599", status: "pending" },
];

const activities = [
  { icon: "🛒", text: <><strong>New order #ORD-8821</strong> from Olivia Carter — $2,499</>, time: "2 min ago", color: "rgba(99,102,241,0.15)" },
  { icon: "📦", text: <><strong>Stock alert:</strong> MacBook Air (M3) is below reorder threshold</>, time: "14 min ago", color: "rgba(245,158,11,0.15)" },
  { icon: "👤", text: <><strong>New customer</strong> James Thornton registered</>, time: "1 hr ago", color: "rgba(16,185,129,0.15)" },
  { icon: "💰", text: <><strong>Payment received</strong> $4,800 from Zenith Corp</>, time: "2 hr ago", color: "rgba(6,182,212,0.15)" },
  { icon: "🚀", text: <><strong>Shipment dispatched</strong> for order #ORD-8815</>, time: "3 hr ago", color: "rgba(139,92,246,0.15)" },
];

const statusBadge = (s: string) => {
  const m: Record<string, string> = { completed: "badge-success", processing: "badge-primary", shipped: "badge-info", pending: "badge-warning" };
  return <span className={`badge ${m[s] || "badge-muted"}`}><span className="badge-dot" />{s}</span>;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-primary)", borderRadius: 12, padding: "0.75rem 1rem", fontSize: "0.8rem" }}>
        <p style={{ color: "var(--text-secondary)", marginBottom: 6 }}>{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color, fontWeight: 600 }}>{p.name}: ${p.value.toLocaleString()}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Welcome back, Admin 👋</h1>
          <p>Here&apos;s what&apos;s happening with your business today.</p>
        </div>
        <div className="page-header-actions">
          <Link href="/reports" className="btn btn-secondary"><TrendingUp size={15} />View Reports</Link>
          <Link href="/sales" className="btn btn-primary"><Plus size={15} />New Order</Link>
        </div>
      </div>

      {/* Quick-stat strip */}
      <div className="stat-strip">
        <div className="stat-strip-inner">
          {[
            { label: "Conversion Rate", value: "3.8%", dot: "#10B981" },
            { label: "Avg. Order Value", value: "$71.10", dot: "#6366F1" },
            { label: "Gross Margin", value: "51.6%", dot: "#06B6D4" },
            { label: "Repeat Purchase Rate", value: "42%", dot: "#F59E0B" },
            { label: "Cart Abandonment", value: "27.4%", dot: "#EF4444" },
            { label: "Active Users Today", value: "1,148", dot: "#8B5CF6" },
            { label: "Refund Rate", value: "1.2%", dot: "#10B981" },
            { label: "Customer Sat. Score", value: "4.7 / 5", dot: "#F59E0B" },
          ].map((chip) => (
            <div className="stat-chip" key={chip.label}>
              <div className="stat-chip-dot" style={{ background: chip.dot }} />
              {chip.label}: <span className="stat-chip-value">{chip.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="kpi-grid">
        <div className="kpi-card indigo" id="kpi-revenue">
          <div className="kpi-top">
            <div className="kpi-icon indigo"><DollarSign size={20} /></div>
            <div className="kpi-trend up"><TrendingUp size={12} />+18.2%</div>
          </div>
          <div className="kpi-value">$91,340</div>
          <div className="kpi-label">Monthly Revenue</div>
        </div>
        <div className="kpi-card teal" id="kpi-orders">
          <div className="kpi-top">
            <div className="kpi-icon teal"><ShoppingCart size={20} /></div>
            <div className="kpi-trend up"><TrendingUp size={12} />+7.4%</div>
          </div>
          <div className="kpi-value">1,284</div>
          <div className="kpi-label">Total Orders</div>
        </div>
        <div className="kpi-card amber" id="kpi-customers">
          <div className="kpi-top">
            <div className="kpi-icon amber"><Users size={20} /></div>
            <div className="kpi-trend up"><TrendingUp size={12} />+12.1%</div>
          </div>
          <div className="kpi-value">8,472</div>
          <div className="kpi-label">Total Customers</div>
        </div>
        <div className="kpi-card rose" id="kpi-inventory">
          <div className="kpi-top">
            <div className="kpi-icon rose"><Package size={20} /></div>
            <div className="kpi-trend down"><TrendingDown size={12} />-3.1%</div>
          </div>
          <div className="kpi-value">3,187</div>
          <div className="kpi-label">Products in Stock</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-grid">
        {/* Revenue Chart */}
        <div className="chart-wrapper">
          <div className="chart-header">
            <div>
              <div className="chart-title">Revenue vs Expenses</div>
              <div className="chart-subtitle">Last 8 months performance</div>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: "#6366F1", display: "inline-block" }} />Revenue
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: "#EF4444", display: "inline-block" }} />Expenses
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366F1" strokeWidth={2} fill="url(#gradRevenue)" dot={false} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#EF4444" strokeWidth={2} fill="url(#gradExpenses)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div className="chart-wrapper">
          <div className="chart-header">
            <div>
              <div className="chart-title">Sales by Category</div>
              <div className="chart-subtitle">Current distribution</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" strokeWidth={0}>
                {categoryData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v: any) => [`${v}%`, ""]} contentStyle={{ background: "var(--bg-secondary)", border: "1px solid var(--border-primary)", borderRadius: 10 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="legend-list" style={{ marginTop: "0.5rem" }}>
            {categoryData.map((d) => (
              <div className="legend-item" key={d.name}>
                <div className="legend-dot" style={{ background: d.color }} />
                <span className="legend-label">{d.name}</span>
                <span className="legend-value">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders + Activity */}
      <div className="grid-2">
        {/* Recent Orders */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>Recent Orders</h2>
            <Link href="/sales" className="btn btn-ghost btn-sm">View all <ArrowRight size={13} /></Link>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order</th><th>Customer</th><th>Amount</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="td-primary td-mono">{o.id}</td>
                    <td>{o.customer}</td>
                    <td className="td-primary">{o.amount}</td>
                    <td>{statusBadge(o.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>Recent Activity</h2>
            <button className="btn btn-ghost btn-sm">Mark all read</button>
          </div>
          <div className="card" style={{ padding: "0.75rem 1.25rem" }}>
            <div className="activity-list">
              {activities.map((a, i) => (
                <div className="activity-item" key={i}>
                  <div className="activity-icon" style={{ background: a.color }}>{a.icon}</div>
                  <div className="activity-body">
                    <div className="activity-text">{a.text}</div>
                    <div className="activity-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
