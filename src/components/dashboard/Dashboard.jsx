import { useEffect, useMemo, useState } from "react";
import merchantsSeed from "../../data/merchants.json";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import "./Dashboard.css";

const STORAGE_KEY = "MERCHANTS_DATA";

export default function Dashboard() {
  const [merchants, setMerchants] = useState([]);

  // filters
  const [statusFilter, setStatusFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  // modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalData, setModalData] = useState([]);

  // ======================
  // Load merchant data
  // ======================
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    setMerchants(stored ? JSON.parse(stored) : merchantsSeed);
  }, []);

  // ======================
  // Apply filters
  // ======================
  const filteredMerchants = useMemo(() => {
    let data = [...merchants];

    if (statusFilter !== "all") {
      data = data.filter((m) => m.status === statusFilter);
    }

    if (riskFilter !== "all") {
      data = data.filter((m) => m.riskLevel === riskFilter);
    }

    return data;
  }, [merchants, statusFilter, riskFilter]);

  // ======================
  // Metrics
  // ======================
  const metrics = useMemo(() => {
    if (!filteredMerchants.length) return null;

    const totalVolume = filteredMerchants.reduce(
      (sum, m) => sum + Number(m.monthlyVolume || 0),
      0
    );

    const activeMerchants = filteredMerchants.filter(
      (m) => m.status === "active"
    ).length;

    const avgSuccessRate =
      100 -
      filteredMerchants.reduce(
        (sum, m) => sum + Number(m.chargebackRatio || 0),
        0
      ) /
        filteredMerchants.length;

    const highRiskCount = filteredMerchants.filter(
      (m) => m.riskLevel === "high"
    ).length;

    return {
      totalVolume,
      activeMerchants,
      avgSuccessRate: avgSuccessRate.toFixed(2),
      highRiskCount,
    };
  }, [filteredMerchants]);

  // ======================
  // Chart Data
  // ======================
  const volumeByRiskData = useMemo(() => {
    const map = { low: 0, medium: 0, high: 0 };

    filteredMerchants.forEach((m) => {
      map[m.riskLevel] += Number(m.monthlyVolume || 0);
    });

    return Object.entries(map).map(([name, value]) => ({
      name,
      value,
    }));
  }, [filteredMerchants]);

  const merchantsByStatusData = useMemo(() => {
    const map = { active: 0, paused: 0, blocked: 0 };

    filteredMerchants.forEach((m) => {
      map[m.status]++;
    });

    return Object.entries(map).map(([name, value]) => ({
      name,
      value,
    }));
  }, [filteredMerchants]);

  if (!metrics) return null;

  return (
    <div className="page-content">
      <h1>Dashboard</h1>

      {/* ======================
          Filters
         ====================== */}
      <div className="dashboard-controls">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
          <option value="blocked">Blocked</option>
        </select>

        <select
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
        >
          <option value="all">All Risk</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* ======================
          Summary Cards
         ====================== */}
      <div className="dashboard-cards">
        <StatCard
          title="Total Monthly Volume"
          value={`$${metrics.totalVolume.toLocaleString()}`}
        />
        <StatCard
          title="Avg Success Rate"
          value={`${metrics.avgSuccessRate}%`}
        />
        <StatCard
          title="Active Merchants"
          value={metrics.activeMerchants}
        />
        <StatCard
          title="High Risk Merchants"
          value={metrics.highRiskCount}
          danger
        />
      </div>

      {/* ======================
          Charts
         ====================== */}
      <div className="dashboard-charts-grid">
        {/* Chart 1: Volume by Risk */}
        <ChartCard title="Monthly Volume by Risk Level">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={volumeByRiskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(v) => `$${Number(v).toLocaleString()}`} />
              <Bar
                dataKey="value"
                onClick={(data) => {
                  const list = filteredMerchants.filter(
                    (m) => m.riskLevel === data.name
                  );
                  setModalTitle(`Merchants with ${data.name} risk`);
                  setModalData(list);
                  setModalOpen(true);
                }}
              >
                {volumeByRiskData.map((d) => (
                  <Cell
                    key={d.name}
                    fill={`var(--risk-${d.name})`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Chart 2: Merchants by Status */}
        <ChartCard title="Merchants by Status">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={merchantsByStatusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="value"
                onClick={(data) => {
                  const list = filteredMerchants.filter(
                    (m) => m.status === data.name
                  );
                  setModalTitle(`Merchants with ${data.name} status`);
                  setModalData(list);
                  setModalOpen(true);
                }}
              >
                {merchantsByStatusData.map((d) => (
                  <Cell
                    key={d.name}
                    fill={`var(--status-${d.name})`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* ======================
          Modal
         ====================== */}
      <MerchantTableModal
        open={modalOpen}
        title={modalTitle}
        data={modalData}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

/* ======================
   Components
   ====================== */

function StatCard({ title, value, danger }) {
  return (
    <div className={`stat-card ${danger ? "danger" : ""}`}>
      <p>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="chart-card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

function MerchantTableModal({ open, title, data, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal large">
        <div className="modal-header">
          <h3>{title}</h3>
          <button onClick={onClose}>✕</button>
        </div>

        <table className="merchant-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Country</th>
              <th>Status</th>
              <th>Risk</th>
              <th>Volume</th>
              <th>Chargeback %</th>
            </tr>
          </thead>
          <tbody>
            {data.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.country}</td>
                <td className={`status ${m.status}`}>{m.status}</td>
                <td className={`risk ${m.riskLevel}`}>{m.riskLevel}</td>
                <td>${m.monthlyVolume}</td>
                <td>{m.chargebackRatio}%</td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="6" className="empty">
                  No merchants found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
