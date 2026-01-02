import { useEffect, useState } from "react";
import "./MerchantDetailModal.css";

const MerchantDetailModal = ({ merchant, onClose, onSave }) => {
  const [status, setStatus] = useState(merchant.status);
  const [riskLevel, setRiskLevel] = useState(merchant.riskLevel);
  const [showConfirm, setShowConfirm] = useState(false);
  

  useEffect(() => {
    setStatus(merchant.status);
    setRiskLevel(merchant.riskLevel);
  }, [merchant]);

  const handleSave = () => {
    // Rule: confirmation if activating with high risk
    if (status === "active" && riskLevel === "high") {
      setShowConfirm(true);
      return;
    }

    onSave({ ...merchant, status, riskLevel });
    onClose();
  };

  const confirmActivation = () => {
    onSave({ ...merchant, status, riskLevel });
    setShowConfirm(false);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{merchant.name}</h2>

        <p><strong>Country:</strong> {merchant.country}</p>
        <p><strong>Monthly Volume:</strong> ${merchant.monthlyVolume.toLocaleString()}</p>
        <p><strong>Chargeback Ratio:</strong> {merchant.chargebackRatio}%</p>

        {/*  Warning Rule */}
        {merchant.chargebackRatio > 2 && status === "active" && (
          <div className="warning">
             Chargeback ratio exceeds 2% while merchant is Active.
          </div>
        )}

        <div className="form-group">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>

        <div className="form-group">
          <label>Risk Level</label>
          <select value={riskLevel} onChange={(e) => setRiskLevel(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Confirmation */}
        {showConfirm && (
          <div className="confirm-box">
            <p>
              This merchant has <strong>High Risk</strong>.
              Are you sure you want to set status to <strong>Active</strong>?
            </p>
            <button className="btn danger" onClick={confirmActivation}>
              Yes, Activate
            </button>
            <button className="btn" onClick={() => setShowConfirm(false)}>
              Cancel
            </button>
          </div>
        )}

        {!showConfirm && (
          <div className="actions">
            <button className="btn primary" onClick={handleSave}>
              Save Changes
            </button>
            <button className="btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MerchantDetailModal;
