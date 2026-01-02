import "./Merchants.css";
import { useEffect, useMemo, useState } from "react";
import merchantsData from "../../data/merchants.json";
import MerchantDetailModal from "./MerchantDetailModal";
import MerchantForm from "../merchants/add-marchant-form/MerchantForm";
import ThemeToggle from "../ThemeToggle"; 
const STORAGE_KEY = "MERCHANTS_DATA";
const ITEMS_PER_PAGE = 5;


const Merchants = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");
  const [sortBy, setSortBy] = useState("");
  const [selectedMerchant, setSelectedMerchant] = useState(null);
  const [merchants, setMerchants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingMerchant, setEditingMerchant] = useState(null);



  // 🔹 Load data (JSON → localStorage → state)
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setMerchants(JSON.parse(stored));
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merchantsData));
      setMerchants(merchantsData);
    }
  }, []);
  // Save merchant (add or update)
  const handleSubmit = (data) => {
    let updated;

    if (editingMerchant) {
      // ✏️ Edit
      updated = merchants.map((m) =>
        m.id === editingMerchant.id
          ? { ...editingMerchant, ...data }
          : m
      );
    } else {
      // ➕ Add
      updated = [
        ...merchants,
        {
          id: `MERCH-${Date.now()}`,
          ...data,
        },
      ];
    }

    setMerchants(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setShowForm(false);
    setEditingMerchant(null);
  };

  const filteredMerchants = useMemo(() => {
    let data = [...merchants];

    // Search by name
    if (search) {
      data = data.filter((m) =>
        m.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    //  Filter by status
    if (statusFilter !== "all") {
      data = data.filter((m) => m.status === statusFilter);
    }

    //  Filter by risk
    if (riskFilter !== "all") {
      data = data.filter((m) => m.riskLevel === riskFilter);
    }

    //  Sorting
    if (sortBy === "volume") {
      data.sort((a, b) => b.monthlyVolume - a.monthlyVolume);
    }

    if (sortBy === "chargeback") {
      data.sort((a, b) => b.chargebackRatio - a.chargebackRatio);
    }

    return data;
  }, [merchants, search, statusFilter, riskFilter, sortBy]);
  const updateMerchant = (updatedMerchant) => {
    const updatedList = merchants.map((m) =>
      m.id === updatedMerchant.id ? updatedMerchant : m
    );

    setMerchants(updatedList);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  };


  return (
    <div className="page-content">
      <div className="merchant-header">
        <h1>Merchants</h1>
        <div className="header-actions">
          <ThemeToggle />

          <button
            className="btn primary"
            onClick={() => {
              setEditingMerchant(null);
              setShowForm(true);
            }}
          >
            + Add Merchant
          </button>
        </div>
      </div>


      {/* Controls */}
      <div className="merchant-controls">
        <input
          type="text"
          placeholder="Search by merchant name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
          <option value="blocked">Blocked</option>
        </select>

        <select onChange={(e) => setRiskFilter(e.target.value)}>
          <option value="all">All Risk</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select onChange={(e) => setSortBy(e.target.value)}>
          <option value="">No Sorting</option>
          <option value="volume">Sort by Volume</option>
          <option value="chargeback">Sort by Chargeback %</option>
        </select>
      </div>

      {/* Table */}
      <div className="merchant-table-wrapper">
        <table className="merchant-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Country</th>
              <th>Status</th>
              <th>Monthly Volume</th>
              <th>Chargeback %</th>
              <th>Risk Level</th>
               <th>Action</th> 
            </tr>
          </thead>

          <tbody>
            {filteredMerchants.map((m) => (
               <tr
              key={m.id}
              onClick={() => {
                setEditingMerchant(m);
                setShowForm(true);
              }}
            > 
                <td>{m.name}</td>
                <td>{m.country}</td>
                <td>
                  <span className={`status ${m.status}`}>{m.status}</span>
                </td>
                <td>${m.monthlyVolume.toLocaleString()}</td>
                <td>{m.chargebackRatio}%</td>
                <td>
                  <span className={`risk ${m.riskLevel}`}>{m.riskLevel}</span>
                </td>
                 <td>
        <button
          className="btn btn-edit"
          onClick={() => {
            setEditingMerchant(m); // 👈 EDIT MODE
            setShowForm(true);     // 👈 OPEN FORM
          }}
        >
          Edit
        </button>
      </td>
              </tr>
            ))}

            {filteredMerchants.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No merchants found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {selectedMerchant && (
          <MerchantDetailModal
            merchant={selectedMerchant}
            onClose={() => setSelectedMerchant(null)}
            onSave={(updated) => {
              updateMerchant(updated);
              setSelectedMerchant(null); //  FORCE UI REFRESH
            }}
          />
        )}
      </div>
      {/* MODAL */}
      {showForm && (
        <div className="modal-backdrop">
          <div className="modal">
            <MerchantForm
              initialData={editingMerchant}
              onSubmit={handleSubmit}
              onClose={() => {
                setShowForm(false);
                setEditingMerchant(null);
              }}
            />
          </div>
        </div>
      )}

    </div>

  );
};

export default Merchants;
