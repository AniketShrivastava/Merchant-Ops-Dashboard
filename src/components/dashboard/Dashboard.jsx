import { useEffect, useMemo, useState } from "react";
import merchantsSeed from "../../data/merchants.json";
import "./Dashboard.css";

const STORAGE_KEY = "MERCHANTS_DATA";

export default function Dashboard() {
  const [merchants, setMerchants] = useState([]);

  // Load merchant data
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    setMerchants(stored ? JSON.parse(stored) : merchantsSeed);
  }, []);

  // ======================
  // Calculated Metrics
  // ======================
  const metrics = useMemo(() => {
    if (!merchants.length) return null;

    const totalVolume = merchants.reduce(
      (sum, m) => sum + Number(m.monthlyVolume || 0),
      0
    );

    const activeMerchants = merchants.filter(
      (m) => m.status === "active"
    ).length;

    const avgSuccessRate =
      100 -
      merchants.reduce(
        (sum, m) => sum + Number(m.chargebackRatio || 0),
        0
      ) /
        merchants.length;

    const highRiskCount = merchants.filter(
      (m) => m.riskLevel === "high"
    ).length;

    return {
      totalVolume,
      activeMerchants,
      avgSuccessRate: avgSuccessRate.toFixed(2),
      highRiskCount,
    };
  }, [merchants]);

  // ======================
  // Grouped Data (Chart)
  // ======================
  const volumeByRisk = useMemo(() => {
    const groups = { low: 0, medium: 0, high: 0 };

    merchants.forEach((m) => {
      groups[m.riskLevel] += Number(m.monthlyVolume || 0);
    });

    return groups;
  }, [merchants]);

  if (!metrics) return null;

  return (
    <div className="page-content">
      <h1>Dashboard</h1>

      {/* ===== Summary Cards ===== */}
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

      {/* ===== Visualization ===== */}
      <div className="dashboard-visual">
        <h2>Volume by Risk Level</h2>

        <table className="merchant-table">
          <thead>
            <tr>
              <th>Risk Level</th>
              <th>Total Volume</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(volumeByRisk).map(([risk, volume]) => (
              <tr key={risk}>
                <td className={`risk ${risk}`}>{risk}</td>
                <td>${volume.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mini Bar Chart */}
        <div className="bar-chart">
          {Object.entries(volumeByRisk).map(([risk, volume]) => (
            <div key={risk} className="bar-item">
              <span>{risk}</span>
              <div className="bar-track">
                <div
                  className={`bar ${risk}`}
                  style={{
                    width: `${
                      (volume / Math.max(...Object.values(volumeByRisk))) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ======================
// Stat Card Component
// ======================
function StatCard({ title, value, danger }) {
  return (
    <div className={`stat-card ${danger ? "danger" : ""}`}>
      <p>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}
