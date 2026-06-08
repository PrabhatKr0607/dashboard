import { useState, useEffect, useMemo } from "react";
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadialBarChart, RadialBar, Legend
} from "recharts";

// ─── THEME ───────────────────────────────────────────────────────────────────
const THEME = {
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  goldDark: "#A07830",
  bg: "#0A0C10",
  surface: "#111318",
  surfaceAlt: "#161A22",
  border: "#1E2330",
  text: "#E8EAF0",
  textMuted: "#6B7280",
  textSoft: "#9CA3AF",
  green: "#22C55E",
  yellow: "#EAB308",
  red: "#EF4444",
  blue: "#3B82F6",
  purple: "#A855F7",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const INITIAL_TARGETS = {
  sales: { target: 5000000, achieved: 3240000 },
  studded: { target: 1500000, achieved: 890000 },
  bills: { target: 120, achieved: 87 },
  ghs: { target: 30, achieved: 22 },
  rga: { target: 15, achieved: 11 },
};

const DAILY_SALES = [
  { day: "1", sales: 85000, studded: 22000 },
  { day: "3", sales: 120000, studded: 45000 },
  { day: "5", sales: 95000, studded: 18000 },
  { day: "7", sales: 210000, studded: 78000 },
  { day: "9", sales: 145000, studded: 52000 },
  { day: "11", sales: 88000, studded: 24000 },
  { day: "13", sales: 175000, studded: 61000 },
  { day: "15", sales: 230000, studded: 92000 },
  { day: "17", sales: 102000, studded: 31000 },
  { day: "19", sales: 165000, studded: 58000 },
  { day: "21", sales: 190000, studded: 72000 },
  { day: "23", sales: 140000, studded: 48000 },
];

const LEADS = [
  { id: 1, name: "Priya Sharma", phone: "9876543210", visitDate: "2025-06-05", value: 850000, product: "Diamond Necklace", occasion: "Anniversary", priority: "hot", status: "hot", followUpDate: "2025-06-10", notes: "Very interested, budget confirmed" },
  { id: 2, name: "Rahul Mehta", phone: "9123456780", visitDate: "2025-06-03", value: 320000, product: "Gold Bangles", occasion: "Wedding", priority: "warm", status: "warm", followUpDate: "2025-06-08", notes: "Comparing with other stores" },
  { id: 3, name: "Sunita Patel", phone: "9988776655", visitDate: "2025-05-28", value: 1200000, product: "Bridal Set", occasion: "Wedding", priority: "hot", status: "hot", followUpDate: "2025-06-07", notes: "Wedding in July, needs full set" },
  { id: 4, name: "Amit Joshi", phone: "9871234560", visitDate: "2025-05-25", value: 450000, product: "Diamond Ring", occasion: "Engagement", priority: "cold", status: "cold", followUpDate: "2025-06-05", notes: "Not sure about budget" },
  { id: 5, name: "Kavya Reddy", phone: "9654321098", visitDate: "2025-06-07", value: 680000, product: "Studded Earrings", occasion: "Birthday", priority: "warm", status: "warm", followUpDate: "2025-06-12", notes: "Gift for wife" },
  { id: 6, name: "Deepak Nair", phone: "9741852963", visitDate: "2025-06-01", value: 250000, product: "Gold Chain", occasion: "Investment", priority: "cold", status: "lost", followUpDate: "2025-06-06", notes: "Went to competitor" },
];

const SCHEMES = [
  { id: 1, name: "Ananya Verma", phone: "9812345670", type: "GHS", enrolled: "2024-12-01", installment: 5000, total: 12, paid: 6, nextDue: "2025-06-15" },
  { id: 2, name: "Ravi Kumar", phone: "9923456781", type: "RGA", enrolled: "2025-01-15", installment: 8000, total: 11, paid: 5, nextDue: "2025-06-20" },
  { id: 3, name: "Meena Iyer", phone: "9734567892", type: "GHS", enrolled: "2024-11-01", installment: 3000, total: 12, paid: 7, nextDue: "2025-06-10" },
  { id: 4, name: "Suresh Babu", phone: "9645678903", type: "RGA", enrolled: "2025-02-01", installment: 10000, total: 11, paid: 4, nextDue: "2025-06-18" },
  { id: 5, name: "Lalitha Devi", phone: "9556789014", type: "GHS", enrolled: "2024-10-15", installment: 6000, total: 12, paid: 8, nextDue: "2025-06-25" },
];

const MATURITIES = [
  { id: 1, name: "Vijay Sharma", scheme: "GHS", maturityDate: "2025-06-18", value: 66000, days: 9 },
  { id: 2, name: "Pooja Nair", scheme: "RGA", maturityDate: "2025-06-25", value: 92000, days: 16 },
  { id: 3, name: "Sanjay Gupta", scheme: "GHS", maturityDate: "2025-07-10", value: 38000, days: 31 },
  { id: 4, name: "Rekha Pillai", scheme: "RGA", maturityDate: "2025-07-20", value: 120000, days: 41 },
  { id: 5, name: "Manoj Tiwari", scheme: "GHS", maturityDate: "2025-06-12", value: 55000, days: 3 },
];

const EMPLOYEES = [
  { id: 1, name: "Aisha Khan", empId: "RSO001", designation: "Senior RSO", courses: 8, completed: 7, quizAvg: 88 },
  { id: 2, name: "Kiran Rao", empId: "RSO002", designation: "RSO", courses: 8, completed: 5, quizAvg: 72 },
  { id: 3, name: "Pradeep Singh", empId: "RSO003", designation: "Junior RSO", courses: 8, completed: 3, quizAvg: 65 },
  { id: 4, name: "Nisha Verma", empId: "RSO004", designation: "RSO", courses: 8, completed: 8, quizAvg: 95 },
  { id: 5, name: "Rohit Das", empId: "RSO005", designation: "Senior RSO", courses: 8, completed: 6, quizAvg: 80 },
];

const QUIZZES = [
  { id: 1, quiz: "Diamond Grading Basics", employee: "Nisha Verma", date: "2025-06-05", score: 95, pass: true },
  { id: 2, quiz: "GHS Scheme Overview", employee: "Aisha Khan", date: "2025-06-06", score: 88, pass: true },
  { id: 3, quiz: "Customer Handling", employee: "Kiran Rao", date: "2025-06-04", score: 72, pass: true },
  { id: 4, quiz: "Studded Sales Pitch", employee: "Pradeep Singh", date: "2025-06-07", score: 58, pass: false },
  { id: 5, quiz: "RGA Scheme Details", employee: "Rohit Das", date: "2025-06-05", score: 82, pass: true },
  { id: 6, quiz: "Diamond Grading Basics", employee: "Kiran Rao", date: "2025-06-08", score: 76, pass: true },
];

const PIPELINE_DATA = [
  { stage: "Inquiry", count: 12, value: 1800000 },
  { stage: "Interested", count: 8, value: 2400000 },
  { stage: "Follow-up", count: 6, value: 1950000 },
  { stage: "Negotiation", count: 4, value: 1680000 },
  { stage: "Converted", count: 3, value: 980000 },
];

const INCENTIVE_RULES = {
  salesSlabs: [
    { min: 0, max: 60, rate: 0 },
    { min: 60, max: 80, rate: 0.5 },
    { min: 80, max: 90, rate: 1.0 },
    { min: 90, max: 100, rate: 1.5 },
    { min: 100, max: Infinity, rate: 2.0 },
  ],
  studdedBonus: 5000,
  schemeBonus: 3000,
};

// ─── UTILS ───────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
const fmtCr = (n) => n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${fmt(n)}`;
const pct = (a, t) => t > 0 ? Math.min(100, Math.round((a / t) * 100)) : 0;
const today = new Date();
const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
const dayOfMonth = today.getDate();
const remainingDays = daysInMonth - dayOfMonth;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Badge({ children, color = "gold" }) {
  const colors = {
    gold: "bg-yellow-900/40 text-yellow-400 border border-yellow-700/40",
    green: "bg-green-900/40 text-green-400 border border-green-700/40",
    red: "bg-red-900/40 text-red-400 border border-red-700/40",
    blue: "bg-blue-900/40 text-blue-400 border border-blue-700/40",
    yellow: "bg-amber-900/40 text-amber-400 border border-amber-700/40",
    purple: "bg-purple-900/40 text-purple-400 border border-purple-700/40",
    gray: "bg-gray-800 text-gray-400 border border-gray-700",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${colors[color]}`}>
      {children}
    </span>
  );
}

function ProgressBar({ value, color = "#C9A84C", height = 6 }) {
  return (
    <div className="w-full rounded-full overflow-hidden" style={{ height, background: "#1E2330" }}>
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${Math.min(100, value)}%`, background: value >= 100 ? THEME.green : color }}
      />
    </div>
  );
}

function KpiCard({ label, target, achieved, unit = "₹", color = THEME.gold, icon }) {
  const p = pct(achieved, target);
  const isNum = unit === "#";
  const display = isNum ? achieved : fmtCr(achieved);
  const targetDisplay = isNum ? target : fmtCr(target);
  return (
    <div className="rounded-2xl p-4 border flex flex-col gap-3" style={{ background: THEME.surface, borderColor: THEME.border }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: THEME.textMuted }}>{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <div>
        <div className="text-2xl font-bold" style={{ color: THEME.text }}>{display}</div>
        <div className="text-xs mt-0.5" style={{ color: THEME.textMuted }}>of {targetDisplay}</div>
      </div>
      <ProgressBar value={p} color={color} />
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold" style={{ color: p >= 100 ? THEME.green : color }}>{p}%</span>
        <span className="text-xs" style={{ color: THEME.textMuted }}>pending: {isNum ? target - achieved : fmtCr(target - achieved)}</span>
      </div>
    </div>
  );
}

function StatChip({ label, value, sub, color = THEME.gold }) {
  return (
    <div className="rounded-xl p-3 border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
      <div className="text-xs mb-1" style={{ color: THEME.textMuted }}>{label}</div>
      <div className="text-xl font-bold" style={{ color }}>{value}</div>
      {sub && <div className="text-xs mt-0.5" style={{ color: THEME.textMuted }}>{sub}</div>}
    </div>
  );
}

function SectionHeader({ title, sub }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold tracking-tight" style={{ color: THEME.text }}>{title}</h2>
      {sub && <p className="text-sm mt-0.5" style={{ color: THEME.textMuted }}>{sub}</p>}
    </div>
  );
}

function Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto rounded-xl border" style={{ borderColor: THEME.border }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ background: THEME.surfaceAlt, borderBottom: `1px solid ${THEME.border}` }}>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3 text-left font-semibold tracking-wide text-xs uppercase" style={{ color: THEME.textMuted }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: `1px solid ${THEME.border}` }}>
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3" style={{ color: THEME.textSoft }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── MODULE: HOME DASHBOARD ───────────────────────────────────────────────────
function HomeDashboard({ targets }) {
  const salesPct = pct(targets.sales.achieved, targets.sales.target);
  const dailyRequired = {
    sales: (targets.sales.target - targets.sales.achieved) / remainingDays,
    studded: (targets.studded.target - targets.studded.achieved) / remainingDays,
    bills: Math.ceil((targets.bills.target - targets.bills.achieved) / remainingDays),
    ghs: Math.ceil((targets.ghs.target - targets.ghs.achieved) / remainingDays),
    rga: Math.ceil((targets.rga.target - targets.rga.achieved) / remainingDays),
  };

  const overdueLeads = LEADS.filter(l => l.status !== "converted" && l.status !== "lost" && new Date(l.followUpDate) < today);
  const maturingSoon = MATURITIES.filter(m => m.days <= 15);

  const weeklyData = [
    { week: "W1", sales: 650000 }, { week: "W2", sales: 890000 },
    { week: "W3", sales: 760000 }, { week: "W4", sales: 940000 },
  ];

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      {overdueLeads.length > 0 && (
        <div className="rounded-xl p-4 border flex items-center gap-3" style={{ background: "#2D1515", borderColor: "#7F1D1D" }}>
          <span className="text-2xl">⚠️</span>
          <div>
            <div className="font-bold" style={{ color: "#FCA5A5" }}>
              {overdueLeads.length} Follow-up{overdueLeads.length > 1 ? "s" : ""} Overdue – Potential Revenue {fmtCr(overdueLeads.reduce((s, l) => s + l.value, 0))}
            </div>
            <div className="text-xs mt-0.5" style={{ color: "#F87171" }}>Take immediate action to avoid losing these opportunities</div>
          </div>
        </div>
      )}

      {/* Month Info */}
      <div className="grid grid-cols-3 gap-3">
        <StatChip label="Month Progress" value={`${Math.round((dayOfMonth / daysInMonth) * 100)}%`} sub={`Day ${dayOfMonth} of ${daysInMonth}`} color={THEME.gold} />
        <StatChip label="Days Remaining" value={remainingDays} sub="working days left" color={THEME.blue} />
        <StatChip label="Sales Run-rate" value={fmtCr(dailyRequired.sales)} sub="needed per day" color={THEME.yellow} />
      </div>

      {/* KPI Cards */}
      <div>
        <div className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: THEME.textMuted }}>KPI Performance</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <KpiCard label="Total Sales" target={targets.sales.target} achieved={targets.sales.achieved} icon="💰" />
          <KpiCard label="Studded Sales" target={targets.studded.target} achieved={targets.studded.achieved} icon="💎" color={THEME.purple} />
          <KpiCard label="Bills" target={targets.bills.target} achieved={targets.bills.achieved} unit="#" icon="🧾" color={THEME.blue} />
          <KpiCard label="GHS Schemes" target={targets.ghs.target} achieved={targets.ghs.achieved} unit="#" icon="📋" color={THEME.green} />
          <KpiCard label="RGA Schemes" target={targets.rga.target} achieved={targets.rga.achieved} unit="#" icon="🔁" color={THEME.yellow} />
          <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
            <div className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: THEME.textMuted }}>Quick Stats</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span style={{ color: THEME.textSoft }}>Hot Leads</span>
                <span className="font-bold" style={{ color: THEME.red }}>{LEADS.filter(l => l.status === "hot").length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: THEME.textSoft }}>Maturities ≤15d</span>
                <span className="font-bold" style={{ color: THEME.yellow }}>{maturingSoon.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: THEME.textSoft }}>Pipeline Value</span>
                <span className="font-bold" style={{ color: THEME.green }}>{fmtCr(PIPELINE_DATA.reduce((s, p) => s + p.value, 0))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: THEME.textSoft }}>Training Tasks</span>
                <span className="font-bold" style={{ color: THEME.blue }}>
                  {EMPLOYEES.reduce((s, e) => s + (e.courses - e.completed), 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
          <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Daily Sales Trend</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={DAILY_SALES}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={THEME.gold} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={THEME.gold} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={THEME.border} />
              <XAxis dataKey="day" stroke={THEME.textMuted} tick={{ fontSize: 11 }} />
              <YAxis stroke={THEME.textMuted} tick={{ fontSize: 11 }} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 8 }} formatter={v => fmtCr(v)} />
              <Area type="monotone" dataKey="sales" stroke={THEME.gold} fill="url(#salesGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
          <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Weekly Performance</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={THEME.border} />
              <XAxis dataKey="week" stroke={THEME.textMuted} tick={{ fontSize: 11 }} />
              <YAxis stroke={THEME.textMuted} tick={{ fontSize: 11 }} tickFormatter={v => `${(v / 100000).toFixed(1)}L`} />
              <Tooltip contentStyle={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 8 }} formatter={v => fmtCr(v)} />
              <Bar dataKey="sales" fill={THEME.gold} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Requirements */}
      <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Daily Requirements (to hit target)</div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "Sales", value: fmtCr(dailyRequired.sales) },
            { label: "Studded", value: fmtCr(dailyRequired.studded) },
            { label: "Bills", value: `${dailyRequired.bills} bills` },
            { label: "GHS", value: `${dailyRequired.ghs} members` },
            { label: "RGA", value: `${dailyRequired.rga} members` },
          ].map((item, i) => (
            <div key={i} className="rounded-xl p-3 text-center border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
              <div className="text-xs mb-1" style={{ color: THEME.textMuted }}>{item.label}</div>
              <div className="text-sm font-bold" style={{ color: THEME.gold }}>{item.value}</div>
              <div className="text-xs mt-1" style={{ color: THEME.textMuted }}>per day</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MODULE: KRA TRACKER ─────────────────────────────────────────────────────
function KRATracker({ targets }) {
  const kras = [
    { key: "sales", label: "Total Sales", icon: "💰", unit: "₹", color: THEME.gold },
    { key: "studded", label: "Studded Sales", icon: "💎", unit: "₹", color: THEME.purple },
    { key: "bills", label: "Bills Count", icon: "🧾", unit: "#", color: THEME.blue },
    { key: "ghs", label: "GHS Enrollments", icon: "📋", unit: "#", color: THEME.green },
    { key: "rga", label: "RGA Enrollments", icon: "🔁", unit: "#", color: THEME.yellow },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader title="KRA Performance Tracker" sub="Monthly targets and achievement overview" />

      <div className="space-y-4">
        {kras.map(kra => {
          const t = targets[kra.key];
          const p = pct(t.achieved, t.target);
          const pending = t.target - t.achieved;
          const dailyReq = pending / remainingDays;
          const isRupee = kra.unit === "₹";

          return (
            <div key={kra.key} className="rounded-2xl p-5 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{kra.icon}</span>
                  <span className="font-semibold" style={{ color: THEME.text }}>{kra.label}</span>
                </div>
                <Badge color={p >= 100 ? "green" : p >= 80 ? "gold" : p >= 60 ? "yellow" : "red"}>
                  {p}%
                </Badge>
              </div>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                  { label: "Target", value: isRupee ? fmtCr(t.target) : t.target },
                  { label: "Achieved", value: isRupee ? fmtCr(t.achieved) : t.achieved, color: kra.color },
                  { label: "Pending", value: isRupee ? fmtCr(pending) : pending, color: THEME.red },
                  { label: "Daily Need", value: isRupee ? fmtCr(dailyReq) : Math.ceil(dailyReq), color: THEME.yellow },
                ].map((item, i) => (
                  <div key={i} className="rounded-xl p-3 border text-center" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                    <div className="text-xs mb-1" style={{ color: THEME.textMuted }}>{item.label}</div>
                    <div className="text-sm font-bold" style={{ color: item.color || THEME.text }}>{item.value}</div>
                  </div>
                ))}
              </div>
              <ProgressBar value={p} color={kra.color} height={8} />
            </div>
          );
        })}
      </div>

      {/* Sales vs Studded Chart */}
      <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Sales vs Studded – Daily Trend</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={DAILY_SALES}>
            <CartesianGrid strokeDasharray="3 3" stroke={THEME.border} />
            <XAxis dataKey="day" stroke={THEME.textMuted} tick={{ fontSize: 11 }} />
            <YAxis stroke={THEME.textMuted} tick={{ fontSize: 11 }} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
            <Tooltip contentStyle={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 8 }} formatter={v => fmtCr(v)} />
            <Legend />
            <Bar dataKey="sales" name="Total Sales" fill={THEME.gold} radius={[4, 4, 0, 0]} />
            <Bar dataKey="studded" name="Studded" fill={THEME.purple} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── MODULE: LEADS ────────────────────────────────────────────────────────────
function LeadManager() {
  const [leads, setLeads] = useState(LEADS);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newLead, setNewLead] = useState({ name: "", phone: "", value: "", product: "", occasion: "", status: "warm", followUpDate: "", notes: "" });

  const statusColor = { hot: "red", warm: "yellow", cold: "blue", converted: "green", lost: "gray" };

  const filtered = leads.filter(l => {
    if (filter !== "all" && l.status !== filter) return false;
    if (search && !l.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const overdue = leads.filter(l => !["converted", "lost"].includes(l.status) && new Date(l.followUpDate) < today);
  const hotValue = leads.filter(l => l.status === "hot").reduce((s, l) => s + l.value, 0);
  const totalPipeline = leads.filter(l => !["lost"].includes(l.status)).reduce((s, l) => s + l.value, 0);

  const addLead = () => {
    if (!newLead.name) return;
    setLeads(prev => [...prev, { ...newLead, id: Date.now(), value: Number(newLead.value), visitDate: new Date().toISOString().split("T")[0], priority: newLead.status }]);
    setNewLead({ name: "", phone: "", value: "", product: "", occasion: "", status: "warm", followUpDate: "", notes: "" });
    setShowForm(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <SectionHeader title="Lead & Follow-up Management" sub="Track and convert your sales opportunities" />
        <button onClick={() => setShowForm(!showForm)} className="px-4 py-2 rounded-xl text-sm font-semibold" style={{ background: THEME.gold, color: "#000" }}>
          + Add Lead
        </button>
      </div>

      {showForm && (
        <div className="rounded-2xl p-5 border space-y-3" style={{ background: THEME.surface, borderColor: THEME.border }}>
          <div className="text-sm font-semibold mb-2" style={{ color: THEME.text }}>New Lead</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "Customer Name", key: "name", type: "text" },
              { label: "Phone", key: "phone", type: "text" },
              { label: "Expected Value (₹)", key: "value", type: "number" },
              { label: "Product Interest", key: "product", type: "text" },
              { label: "Occasion", key: "occasion", type: "text" },
              { label: "Follow-up Date", key: "followUpDate", type: "date" },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs mb-1 block" style={{ color: THEME.textMuted }}>{f.label}</label>
                <input type={f.type} value={newLead[f.key]} onChange={e => setNewLead(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border, color: THEME.text }} />
              </div>
            ))}
          </div>
          <div>
            <label className="text-xs mb-1 block" style={{ color: THEME.textMuted }}>Status</label>
            <select value={newLead.status} onChange={e => setNewLead(p => ({ ...p, status: e.target.value }))}
              className="rounded-lg px-3 py-2 text-sm border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border, color: THEME.text }}>
              {["hot", "warm", "cold"].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs mb-1 block" style={{ color: THEME.textMuted }}>Notes</label>
            <textarea value={newLead.notes} onChange={e => setNewLead(p => ({ ...p, notes: e.target.value }))} rows={2}
              className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border, color: THEME.text }} />
          </div>
          <button onClick={addLead} className="px-5 py-2 rounded-xl text-sm font-semibold" style={{ background: THEME.gold, color: "#000" }}>Save Lead</button>
        </div>
      )}

      {overdue.length > 0 && (
        <div className="rounded-xl p-3 border flex gap-2 items-center" style={{ background: "#2D1515", borderColor: "#7F1D1D" }}>
          <span>🚨</span>
          <span className="text-sm font-semibold" style={{ color: "#FCA5A5" }}>
            {overdue.length} overdue follow-ups — {fmtCr(overdue.reduce((s, l) => s + l.value, 0))} at risk
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatChip label="Hot Leads" value={leads.filter(l => l.status === "hot").length} sub={fmtCr(hotValue)} color={THEME.red} />
        <StatChip label="Warm Leads" value={leads.filter(l => l.status === "warm").length} color={THEME.yellow} />
        <StatChip label="Overdue" value={overdue.length} color={THEME.red} sub="follow-ups" />
        <StatChip label="Pipeline" value={fmtCr(totalPipeline)} color={THEME.green} sub="potential" />
      </div>

      <div className="flex flex-wrap gap-2">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search leads..."
          className="rounded-lg px-3 py-2 text-sm border flex-1 min-w-[180px]" style={{ background: THEME.surfaceAlt, borderColor: THEME.border, color: THEME.text }} />
        {["all", "hot", "warm", "cold", "converted", "lost"].map(s => (
          <button key={s} onClick={() => setFilter(s)} className="px-3 py-2 rounded-lg text-xs font-semibold capitalize border"
            style={{ background: filter === s ? THEME.gold : THEME.surfaceAlt, color: filter === s ? "#000" : THEME.textSoft, borderColor: filter === s ? THEME.gold : THEME.border }}>
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(lead => (
          <div key={lead.id} className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-semibold" style={{ color: THEME.text }}>{lead.name}</div>
                <div className="text-xs mt-0.5" style={{ color: THEME.textMuted }}>{lead.phone} · {lead.occasion}</div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge color={statusColor[lead.status]}>{lead.status.toUpperCase()}</Badge>
                <span className="text-sm font-bold" style={{ color: THEME.gold }}>{fmtCr(lead.value)}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
              <div style={{ color: THEME.textMuted }}>Product: <span style={{ color: THEME.textSoft }}>{lead.product}</span></div>
              <div style={{ color: THEME.textMuted }}>Follow-up: <span style={{ color: new Date(lead.followUpDate) < today ? THEME.red : THEME.textSoft }}>{lead.followUpDate}</span></div>
            </div>
            {lead.notes && <div className="text-xs mt-2 p-2 rounded-lg" style={{ background: THEME.surfaceAlt, color: THEME.textSoft }}>{lead.notes}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE: SCHEME TRACKER ───────────────────────────────────────────────────
function SchemeTracker() {
  const [schemes] = useState(SCHEMES);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? schemes : schemes.filter(s => s.type === filter);

  return (
    <div className="space-y-5">
      <SectionHeader title="Scheme Tracker" sub="GHS & RGA customer enrollment and payment tracking" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatChip label="GHS Members" value={schemes.filter(s => s.type === "GHS").length} color={THEME.green} />
        <StatChip label="RGA Members" value={schemes.filter(s => s.type === "RGA").length} color={THEME.blue} />
        <StatChip label="Due This Month" value={schemes.length} color={THEME.yellow} />
        <StatChip label="Monthly Collection" value={fmtCr(schemes.reduce((s, sc) => s + sc.installment, 0))} color={THEME.gold} />
      </div>

      <div className="flex gap-2">
        {["all", "GHS", "RGA"].map(t => (
          <button key={t} onClick={() => setFilter(t)} className="px-4 py-2 rounded-lg text-sm font-semibold border"
            style={{ background: filter === t ? THEME.gold : THEME.surfaceAlt, color: filter === t ? "#000" : THEME.textSoft, borderColor: filter === t ? THEME.gold : THEME.border }}>
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(s => {
          const completionPct = Math.round((s.paid / s.total) * 100);
          const daysUntilDue = Math.ceil((new Date(s.nextDue) - today) / (1000 * 60 * 60 * 24));
          return (
            <div key={s.id} className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-semibold" style={{ color: THEME.text }}>{s.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: THEME.textMuted }}>{s.phone} · Enrolled {s.enrolled}</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge color={s.type === "GHS" ? "green" : "blue"}>{s.type}</Badge>
                  <span className="text-sm font-bold" style={{ color: THEME.gold }}>₹{fmt(s.installment)}/mo</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="rounded-lg p-2 text-center border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                  <div className="text-xs" style={{ color: THEME.textMuted }}>Paid</div>
                  <div className="font-bold text-sm" style={{ color: THEME.green }}>{s.paid}/{s.total}</div>
                </div>
                <div className="rounded-lg p-2 text-center border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                  <div className="text-xs" style={{ color: THEME.textMuted }}>Pending</div>
                  <div className="font-bold text-sm" style={{ color: THEME.yellow }}>{s.total - s.paid}</div>
                </div>
                <div className="rounded-lg p-2 text-center border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                  <div className="text-xs" style={{ color: THEME.textMuted }}>Next Due</div>
                  <div className="font-bold text-sm" style={{ color: daysUntilDue <= 5 ? THEME.red : THEME.blue }}>{daysUntilDue}d</div>
                </div>
              </div>
              <ProgressBar value={completionPct} color={THEME.green} />
              <div className="flex justify-between text-xs mt-1">
                <span style={{ color: THEME.textMuted }}>{completionPct}% complete</span>
                <span style={{ color: THEME.textMuted }}>Next: {s.nextDue}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── MODULE: MATURITY TRACKER ─────────────────────────────────────────────────
function MaturityTracker() {
  const getColor = (days) => {
    if (days <= 15) return THEME.red;
    if (days <= 30) return THEME.yellow;
    return THEME.green;
  };
  const getBadgeColor = (days) => {
    if (days <= 15) return "red";
    if (days <= 30) return "yellow";
    return "green";
  };

  const sorted = [...MATURITIES].sort((a, b) => a.days - b.days);

  return (
    <div className="space-y-5">
      <SectionHeader title="Maturity Tracker" sub="Upcoming scheme maturities and action alerts" />

      <div className="grid grid-cols-3 gap-3">
        <StatChip label="≤ 15 Days" value={MATURITIES.filter(m => m.days <= 15).length} color={THEME.red} sub="urgent" />
        <StatChip label="15–30 Days" value={MATURITIES.filter(m => m.days > 15 && m.days <= 30).length} color={THEME.yellow} sub="watch" />
        <StatChip label="> 30 Days" value={MATURITIES.filter(m => m.days > 30).length} color={THEME.green} sub="safe" />
      </div>

      <div className="space-y-3">
        {sorted.map(m => (
          <div key={m.id} className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold" style={{ color: THEME.text }}>{m.name}</div>
                <div className="text-xs mt-0.5" style={{ color: THEME.textMuted }}>{m.scheme} · Matures {m.maturityDate}</div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge color={getBadgeColor(m.days)}>{m.days} days</Badge>
                <span className="text-sm font-bold" style={{ color: THEME.gold }}>{fmtCr(m.value)}</span>
              </div>
            </div>
            <div className="mt-3 rounded-lg p-2 flex items-center gap-2 border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
              <div className="h-2 w-2 rounded-full" style={{ background: getColor(m.days) }} />
              <span className="text-xs" style={{ color: THEME.textMuted }}>
                {m.days <= 7 ? "🔴 Urgent – contact immediately" : m.days <= 15 ? "🟡 High priority – schedule call this week" : m.days <= 30 ? "🟡 Plan conversion strategy" : "🟢 Monitor – follow up closer to date"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Timeline visual */}
      <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Maturity Value at Risk</div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={sorted.map(m => ({ name: m.name.split(" ")[0], value: m.value / 1000, days: m.days }))}>
            <CartesianGrid strokeDasharray="3 3" stroke={THEME.border} />
            <XAxis dataKey="name" stroke={THEME.textMuted} tick={{ fontSize: 11 }} />
            <YAxis stroke={THEME.textMuted} tick={{ fontSize: 11 }} tickFormatter={v => `${v}K`} />
            <Tooltip contentStyle={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 8 }} formatter={v => `₹${v}K`} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {sorted.map((m, i) => <Cell key={i} fill={getColor(m.days)} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── MODULE: PIPELINE ─────────────────────────────────────────────────────────
function Pipeline() {
  const total = PIPELINE_DATA.reduce((s, p) => s + p.value, 0);
  const colors = [THEME.blue, THEME.gold, THEME.yellow, THEME.purple, THEME.green];

  return (
    <div className="space-y-5">
      <SectionHeader title="Opportunity Pipeline" sub="Sales funnel and conversion tracking" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatChip label="Total Pipeline" value={fmtCr(total)} color={THEME.gold} />
        <StatChip label="Hot Value" value={fmtCr(LEADS.filter(l => l.status === "hot").reduce((s, l) => s + l.value, 0))} color={THEME.red} />
        <StatChip label="Conversion Rate" value="18%" color={THEME.green} />
        <StatChip label="Avg Deal Size" value={fmtCr(total / PIPELINE_DATA.reduce((s, p) => s + p.count, 0))} color={THEME.blue} />
      </div>

      {/* Funnel */}
      <div className="rounded-2xl p-5 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Pipeline Funnel</div>
        <div className="space-y-2">
          {PIPELINE_DATA.map((stage, i) => {
            const width = Math.round((stage.value / total) * 100);
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="w-24 text-xs text-right" style={{ color: THEME.textMuted }}>{stage.stage}</div>
                <div className="flex-1 rounded-full overflow-hidden" style={{ height: 28, background: THEME.surfaceAlt }}>
                  <div className="h-full rounded-full flex items-center px-3 transition-all duration-700" style={{ width: `${width}%`, background: colors[i] }}>
                    <span className="text-xs font-bold text-white">{stage.count}</span>
                  </div>
                </div>
                <div className="w-20 text-xs text-right font-semibold" style={{ color: colors[i] }}>{fmtCr(stage.value)}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
          <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Value by Stage</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={PIPELINE_DATA} dataKey="value" nameKey="stage" cx="50%" cy="50%" outerRadius={75} innerRadius={40}>
                {PIPELINE_DATA.map((_, i) => <Cell key={i} fill={colors[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: THEME.surface, border: `1px solid ${THEME.border}`, borderRadius: 8 }} formatter={v => fmtCr(v)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
          <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Leads by Status</div>
          <div className="space-y-3">
            {["hot", "warm", "cold", "converted", "lost"].map(status => {
              const count = LEADS.filter(l => l.status === status).length;
              const val = LEADS.filter(l => l.status === status).reduce((s, l) => s + l.value, 0);
              const color = { hot: THEME.red, warm: THEME.yellow, cold: THEME.blue, converted: THEME.green, lost: THEME.textMuted }[status];
              return (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full" style={{ background: color }} />
                    <span className="text-sm capitalize" style={{ color: THEME.textSoft }}>{status}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: THEME.textMuted }}>{count} leads</span>
                    <span className="text-sm font-semibold" style={{ color }}>{fmtCr(val)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MODULE: LEARNING CHAMPION ────────────────────────────────────────────────
function LearningChampion() {
  const [tab, setTab] = useState("employees");

  const sorted = [...EMPLOYEES].sort((a, b) => b.completed / b.courses - a.completed / a.courses);

  return (
    <div className="space-y-5">
      <SectionHeader title="Learning Champion Dashboard" sub="Staff training progress and performance" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatChip label="Total Staff" value={EMPLOYEES.length} color={THEME.blue} />
        <StatChip label="Avg Completion" value={`${Math.round(EMPLOYEES.reduce((s, e) => s + (e.completed / e.courses * 100), 0) / EMPLOYEES.length)}%`} color={THEME.gold} />
        <StatChip label="Avg Quiz Score" value={`${Math.round(EMPLOYEES.reduce((s, e) => s + e.quizAvg, 0) / EMPLOYEES.length)}%`} color={THEME.green} />
        <StatChip label="Pending Tasks" value={EMPLOYEES.reduce((s, e) => s + (e.courses - e.completed), 0)} color={THEME.red} />
      </div>

      <div className="flex gap-2">
        {["employees", "leaderboard"].map(t => (
          <button key={t} onClick={() => setTab(t)} className="px-4 py-2 rounded-lg text-sm font-semibold border capitalize"
            style={{ background: tab === t ? THEME.gold : THEME.surfaceAlt, color: tab === t ? "#000" : THEME.textSoft, borderColor: tab === t ? THEME.gold : THEME.border }}>
            {t}
          </button>
        ))}
      </div>

      {tab === "employees" ? (
        <div className="space-y-3">
          {EMPLOYEES.map(emp => {
            const cp = Math.round((emp.completed / emp.courses) * 100);
            return (
              <div key={emp.id} className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-semibold" style={{ color: THEME.text }}>{emp.name}</div>
                    <div className="text-xs" style={{ color: THEME.textMuted }}>{emp.empId} · {emp.designation}</div>
                  </div>
                  <Badge color={cp === 100 ? "green" : cp >= 75 ? "gold" : cp >= 50 ? "yellow" : "red"}>{cp}%</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                  <div className="rounded-lg p-2 border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                    <div className="text-xs" style={{ color: THEME.textMuted }}>Assigned</div>
                    <div className="font-bold" style={{ color: THEME.text }}>{emp.courses}</div>
                  </div>
                  <div className="rounded-lg p-2 border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                    <div className="text-xs" style={{ color: THEME.textMuted }}>Done</div>
                    <div className="font-bold" style={{ color: THEME.green }}>{emp.completed}</div>
                  </div>
                  <div className="rounded-lg p-2 border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                    <div className="text-xs" style={{ color: THEME.textMuted }}>Quiz Avg</div>
                    <div className="font-bold" style={{ color: THEME.blue }}>{emp.quizAvg}%</div>
                  </div>
                </div>
                <ProgressBar value={cp} color={cp >= 75 ? THEME.green : cp >= 50 ? THEME.yellow : THEME.red} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border overflow-hidden" style={{ borderColor: THEME.border }}>
          <div className="p-4 border-b" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
            <div className="text-sm font-semibold" style={{ color: THEME.text }}>Completion Leaderboard</div>
          </div>
          {sorted.map((emp, i) => {
            const cp = Math.round((emp.completed / emp.courses) * 100);
            return (
              <div key={emp.id} className="flex items-center gap-4 p-4 border-b" style={{ borderColor: THEME.border }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: i === 0 ? THEME.gold : i === 1 ? "#9CA3AF" : i === 2 ? "#92400E" : THEME.surfaceAlt, color: i < 3 ? "#000" : THEME.textMuted }}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold" style={{ color: THEME.text }}>{emp.name}</div>
                  <div className="text-xs" style={{ color: THEME.textMuted }}>{emp.designation}</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-bold text-sm" style={{ color: cp >= 90 ? THEME.green : THEME.gold }}>{cp}%</span>
                  <span className="text-xs" style={{ color: THEME.textMuted }}>Quiz: {emp.quizAvg}%</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quiz Section */}
      <div className="rounded-2xl p-4 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold mb-4" style={{ color: THEME.text }}>Recent Quiz Results</div>
        <Table
          headers={["Quiz", "Employee", "Date", "Score", "Result"]}
          rows={QUIZZES.map(q => [
            q.quiz,
            q.employee,
            q.date,
            <span style={{ color: q.score >= 75 ? THEME.green : THEME.red, fontWeight: 600 }}>{q.score}%</span>,
            <Badge color={q.pass ? "green" : "red"}>{q.pass ? "PASS" : "FAIL"}</Badge>
          ])}
        />
      </div>
    </div>
  );
}

// ─── MODULE: DAILY PLANNER ────────────────────────────────────────────────────
function DailyPlanner({ targets }) {
  const todayLeads = LEADS.filter(l => l.followUpDate === new Date().toISOString().split("T")[0]);
  const maturitiesThisWeek = MATURITIES.filter(m => m.days <= 7);
  const pendingTraining = EMPLOYEES.filter(e => e.completed < e.courses);

  const dailySales = (targets.sales.target - targets.sales.achieved) / remainingDays;
  const dailyStudded = (targets.studded.target - targets.studded.achieved) / remainingDays;
  const dailyBills = Math.ceil((targets.bills.target - targets.bills.achieved) / remainingDays);

  return (
    <div className="space-y-5">
      <SectionHeader title="Daily Planner" sub={`${today.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}`} />

      <div className="rounded-2xl p-5 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: THEME.text }}>
          <span>🎯</span> Today's Targets
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: "Sales Goal", value: fmtCr(dailySales), icon: "💰" },
            { label: "Studded Goal", value: fmtCr(dailyStudded), icon: "💎" },
            { label: "Bills Goal", value: `${dailyBills} bills`, icon: "🧾" },
            { label: "GHS Goal", value: `${Math.ceil((targets.ghs.target - targets.ghs.achieved) / remainingDays)} members`, icon: "📋" },
            { label: "RGA Goal", value: `${Math.ceil((targets.rga.target - targets.rga.achieved) / remainingDays)} members`, icon: "🔁" },
          ].map((t, i) => (
            <div key={i} className="rounded-xl p-3 border text-center" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
              <div className="text-xl mb-1">{t.icon}</div>
              <div className="text-sm font-bold" style={{ color: THEME.gold }}>{t.value}</div>
              <div className="text-xs mt-0.5" style={{ color: THEME.textMuted }}>{t.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl p-5 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: THEME.text }}>
          <span>📋</span> Today's Tasks
        </div>
        <div className="space-y-3">
          {todayLeads.length === 0 && maturitiesThisWeek.length === 0 && pendingTraining.length === 0 ? (
            <div className="text-center py-6 text-sm" style={{ color: THEME.textMuted }}>No urgent tasks for today 🎉</div>
          ) : (
            <>
              {todayLeads.map(l => (
                <div key={l.id} className="flex items-center gap-3 p-3 rounded-xl border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                  <span className="text-lg">📞</span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold" style={{ color: THEME.text }}>Follow-up: {l.name}</div>
                    <div className="text-xs" style={{ color: THEME.textMuted }}>{l.product} · {fmtCr(l.value)}</div>
                  </div>
                  <Badge color="yellow">TODAY</Badge>
                </div>
              ))}
              {maturitiesThisWeek.map(m => (
                <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                  <span className="text-lg">⏰</span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold" style={{ color: THEME.text }}>Maturity Alert: {m.name}</div>
                    <div className="text-xs" style={{ color: THEME.textMuted }}>{m.scheme} · {fmtCr(m.value)} · {m.days} days</div>
                  </div>
                  <Badge color="red">URGENT</Badge>
                </div>
              ))}
              {pendingTraining.slice(0, 2).map(e => (
                <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl border" style={{ background: THEME.surfaceAlt, borderColor: THEME.border }}>
                  <span className="text-lg">📚</span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold" style={{ color: THEME.text }}>Training: {e.name}</div>
                    <div className="text-xs" style={{ color: THEME.textMuted }}>{e.courses - e.completed} courses pending</div>
                  </div>
                  <Badge color="blue">LEARNING</Badge>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MODULE: INCENTIVE CALCULATOR ─────────────────────────────────────────────
function IncentiveCalculator({ targets }) {
  const salesPct = pct(targets.sales.achieved, targets.sales.target);
  const studdedPct = pct(targets.studded.achieved, targets.studded.target);
  const ghsPct = pct(targets.ghs.achieved, targets.ghs.target);
  const rgaPct = pct(targets.rga.achieved, targets.rga.target);
  const schemePct = Math.round((ghsPct + rgaPct) / 2);

  const getSalesIncentive = (pct) => {
    const slab = INCENTIVE_RULES.salesSlabs.find(s => pct >= s.min && pct < s.max);
    return slab ? (targets.sales.target * slab.rate) / 100 : 0;
  };

  const salesIncentive = getSalesIncentive(salesPct);
  const studdedBonus = studdedPct >= 80 ? INCENTIVE_RULES.studdedBonus : 0;
  const schemeBonus = schemePct >= 80 ? INCENTIVE_RULES.schemeBonus : 0;
  const totalIncentive = salesIncentive + studdedBonus + schemeBonus;

  const projectedPct = pct(targets.sales.target, targets.sales.target);
  const projectedIncentive = getSalesIncentive(projectedPct) + INCENTIVE_RULES.studdedBonus + INCENTIVE_RULES.schemeBonus;

  return (
    <div className="space-y-5">
      <SectionHeader title="Incentive Calculator" sub="Estimated incentive based on current achievement" />

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl p-5 border col-span-2 sm:col-span-1" style={{ background: THEME.surface, borderColor: THEME.border }}>
          <div className="text-xs mb-1" style={{ color: THEME.textMuted }}>Estimated Incentive</div>
          <div className="text-3xl font-bold" style={{ color: THEME.gold }}>₹{fmt(totalIncentive)}</div>
          <div className="text-xs mt-1" style={{ color: THEME.textMuted }}>at current achievement</div>
        </div>
        <div className="rounded-2xl p-5 border col-span-2 sm:col-span-1" style={{ background: THEME.surface, borderColor: THEME.border }}>
          <div className="text-xs mb-1" style={{ color: THEME.textMuted }}>If 100% Achieved</div>
          <div className="text-3xl font-bold" style={{ color: THEME.green }}>₹{fmt(projectedIncentive)}</div>
          <div className="text-xs mt-1" style={{ color: THEME.textMuted }}>maximum potential</div>
        </div>
      </div>

      <div className="rounded-2xl p-5 border space-y-4" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold" style={{ color: THEME.text }}>Incentive Breakdown</div>
        {[
          { label: "Sales Incentive", value: salesIncentive, pct: salesPct, threshold: 60, color: THEME.gold },
          { label: "Studded Bonus", value: studdedBonus, pct: studdedPct, threshold: 80, color: THEME.purple },
          { label: "Scheme Bonus", value: schemeBonus, pct: schemePct, threshold: 80, color: THEME.green },
        ].map((item, i) => (
          <div key={i}>
            <div className="flex justify-between mb-1">
              <span className="text-sm" style={{ color: THEME.textSoft }}>{item.label}</span>
              <div className="flex gap-2 items-center">
                <Badge color={item.pct >= item.threshold ? "green" : "red"}>{item.pct}%</Badge>
                <span className="text-sm font-bold" style={{ color: item.value > 0 ? item.color : THEME.textMuted }}>₹{fmt(item.value)}</span>
              </div>
            </div>
            <ProgressBar value={item.pct} color={item.color} />
            {item.pct < item.threshold && (
              <div className="text-xs mt-1" style={{ color: THEME.red }}>⚠ Need {item.threshold}% to unlock this bonus</div>
            )}
          </div>
        ))}
      </div>

      {/* Slab table */}
      <div className="rounded-2xl p-5 border" style={{ background: THEME.surface, borderColor: THEME.border }}>
        <div className="text-sm font-semibold mb-3" style={{ color: THEME.text }}>Sales Incentive Slabs</div>
        <Table
          headers={["Achievement %", "Incentive Rate", "On ₹50L Target"]}
          rows={INCENTIVE_RULES.salesSlabs.map(s => [
            `${s.min}% – ${s.max === Infinity ? "100%+" : s.max + "%"}`,
            `${s.rate}%`,
            s.rate > 0 ? `₹${fmt(targets.sales.target * s.rate / 100)}` : "—"
          ])}
        />
      </div>
    </div>
  );
}

// ─── NOTIFICATION CENTER ──────────────────────────────────────────────────────
function NotificationCenter() {
  const notifications = [
    { icon: "🔴", title: "Overdue Follow-up", msg: "Priya Sharma – Diamond Necklace ₹8.5L", time: "2h ago", type: "urgent" },
    { icon: "⏰", title: "Maturity Alert", msg: "Manoj Tiwari – GHS matures in 3 days", time: "Today", type: "urgent" },
    { icon: "💰", title: "Payment Due", msg: "Meena Iyer – GHS installment due on June 10", time: "Tomorrow", type: "payment" },
    { icon: "📚", title: "Training Pending", msg: "Pradeep Singh – 5 courses incomplete", time: "This week", type: "training" },
    { icon: "❌", title: "Quiz Failed", msg: "Pradeep Singh failed Studded Sales Pitch (58%)", time: "Yesterday", type: "quiz" },
    { icon: "📋", title: "Scheme Due", msg: "Ravi Kumar – RGA payment due June 20", time: "12 days", type: "scheme" },
  ];

  const typeColor = { urgent: "red", payment: "yellow", training: "blue", quiz: "purple", scheme: "green" };

  return (
    <div className="space-y-5">
      <SectionHeader title="Notification Center" sub="All alerts and reminders in one place" />
      <div className="space-y-3">
        {notifications.map((n, i) => (
          <div key={i} className="rounded-2xl p-4 border flex items-start gap-3" style={{ background: THEME.surface, borderColor: THEME.border }}>
            <span className="text-xl mt-0.5">{n.icon}</span>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-sm" style={{ color: THEME.text }}>{n.title}</span>
                <Badge color={typeColor[n.type]}>{n.time}</Badge>
              </div>
              <div className="text-xs mt-1" style={{ color: THEME.textMuted }}>{n.msg}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { key: "home", label: "Dashboard", icon: "🏠" },
  { key: "kra", label: "KRA Tracker", icon: "📊" },
  { key: "leads", label: "Leads", icon: "🎯" },
  { key: "schemes", label: "Schemes", icon: "📋" },
  { key: "maturity", label: "Maturity", icon: "⏰" },
  { key: "pipeline", label: "Pipeline", icon: "🔄" },
  { key: "learning", label: "Learning", icon: "📚" },
  { key: "planner", label: "Planner", icon: "📅" },
  { key: "incentive", label: "Incentive", icon: "💸" },
  { key: "notifications", label: "Alerts", icon: "🔔" },
];

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("home");
  const [targets] = useState(INITIAL_TARGETS);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderModule = () => {
    switch (active) {
      case "home": return <HomeDashboard targets={targets} />;
      case "kra": return <KRATracker targets={targets} />;
      case "leads": return <LeadManager />;
      case "schemes": return <SchemeTracker />;
      case "maturity": return <MaturityTracker />;
      case "pipeline": return <Pipeline />;
      case "learning": return <LearningChampion />;
      case "planner": return <DailyPlanner targets={targets} />;
      case "incentive": return <IncentiveCalculator targets={targets} />;
      case "notifications": return <NotificationCenter />;
      default: return <HomeDashboard targets={targets} />;
    }
  };

  const current = NAV_ITEMS.find(n => n.key === active);

  return (
    <div className="min-h-screen flex" style={{ background: THEME.bg, fontFamily: "'DM Sans', 'IBM Plex Sans', system-ui, sans-serif" }}>
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r transition-all duration-300 lg:relative lg:translate-x-0 ${sidebarOpen ? "translate-x-0 w-56" : "-translate-x-full lg:w-56"}`}
        style={{ background: THEME.surface, borderColor: THEME.border, width: 224 }}
      >
        {/* Logo */}
        <div className="p-5 border-b" style={{ borderColor: THEME.border }}>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg flex items-center justify-center font-bold text-sm" style={{ background: THEME.gold, color: "#000" }}>💍</div>
            <div>
              <div className="font-bold text-sm" style={{ color: THEME.text }}>RSO Pro</div>
              <div className="text-xs" style={{ color: THEME.textMuted }}>Jewelry Dashboard</div>
            </div>
          </div>
        </div>

        {/* User */}
        <div className="px-4 py-3 border-b" style={{ borderColor: THEME.border }}>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: THEME.goldDark, color: THEME.goldLight }}>AK</div>
            <div>
              <div className="text-sm font-semibold" style={{ color: THEME.text }}>Aisha Khan</div>
              <div className="text-xs" style={{ color: THEME.textMuted }}>Senior RSO</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 overflow-y-auto space-y-1">
          {NAV_ITEMS.map(item => (
            <button key={item.key} onClick={() => { setActive(item.key); setSidebarOpen(false); }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{
                background: active === item.key ? `${THEME.gold}20` : "transparent",
                color: active === item.key ? THEME.gold : THEME.textSoft,
                borderLeft: active === item.key ? `2px solid ${THEME.gold}` : "2px solid transparent"
              }}>
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Month progress */}
        <div className="p-4 border-t" style={{ borderColor: THEME.border }}>
          <div className="text-xs mb-2 flex justify-between" style={{ color: THEME.textMuted }}>
            <span>Month Progress</span>
            <span style={{ color: THEME.gold }}>{Math.round((dayOfMonth / daysInMonth) * 100)}%</span>
          </div>
          <ProgressBar value={Math.round((dayOfMonth / daysInMonth) * 100)} />
          <div className="text-xs mt-1" style={{ color: THEME.textMuted }}>{remainingDays} days remaining</div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 flex items-center gap-3 px-4 py-3 border-b" style={{ background: `${THEME.surface}E0`, borderColor: THEME.border, backdropFilter: "blur(12px)" }}>
          <button className="lg:hidden p-2 rounded-lg" style={{ background: THEME.surfaceAlt }} onClick={() => setSidebarOpen(true)}>
            <span className="text-lg">☰</span>
          </button>
          <div>
            <h1 className="font-bold text-base" style={{ color: THEME.text }}>{current?.icon} {current?.label}</h1>
            <div className="text-xs" style={{ color: THEME.textMuted }}>
              {today.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg text-xs font-semibold border" style={{ background: THEME.surfaceAlt, color: THEME.gold, borderColor: THEME.border }}>
              {pct(targets.sales.achieved, targets.sales.target)}% Sales
            </div>
            <div className="relative">
              <button className="p-2 rounded-lg" style={{ background: THEME.surfaceAlt }}>🔔</button>
              <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: THEME.red, color: "#fff" }}>6</div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 overflow-y-auto" style={{ maxWidth: 900, margin: "0 auto", width: "100%" }}>
          {renderModule()}
        </main>
      </div>
    </div>
  );
}
