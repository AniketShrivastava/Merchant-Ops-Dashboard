import { useState } from "react";
import "./MerchantForm.css";

const initialState = {
  name: "",
  country: "",
  monthlyVolume: "",
  chargebackRatio: "",
  status: "active",
  riskLevel: "low",
};

export default function MerchantForm({ onSubmit,onClose, initialData }) {
  const [form, setForm] = useState(initialData || initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = (data = form) => {
    const err = {};

    if (!data.name || data.name.trim().length < 3) {
      err.name = "Name must be at least 3 characters";
    }

    if (!data.country) {
      err.country = "Country is required";
    }

    if (!data.monthlyVolume || Number(data.monthlyVolume) <= 0) {
      err.monthlyVolume = "Monthly volume must be greater than 0";
    }

    if (
      data.chargebackRatio &&
      (Number(data.chargebackRatio) < 0 ||
        Number(data.chargebackRatio) > 100)
    ) {
      err.chargebackRatio = "Must be between 0 and 100";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    validate(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate API
    onSubmit?.(form);
    setLoading(false);
  };

  const isInvalid = Object.keys(errors).length > 0;

  return (
    <form className="merchant-form" onSubmit={handleSubmit}>
      <h2>{initialData ? "Edit Merchant" : "Add Merchant"}</h2>

      <Field label="Name" error={errors.name}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Merchant name"
        />
      </Field>

      <Field label="Country" error={errors.country}>
        <select name="country" value={form.country} onChange={handleChange}>
          <option value="">Select country</option>
          <option value="IN">India</option>
          <option value="US">United States</option>
          <option value="UK">United Kingdom</option>
        </select>
      </Field>

      <Field label="Monthly Volume" error={errors.monthlyVolume}>
        <input
          type="number"
          name="monthlyVolume"
          value={form.monthlyVolume}
          onChange={handleChange}
        />
      </Field>

      <Field label="Chargeback Ratio (%)" error={errors.chargebackRatio}>
        <input
          type="number"
          name="chargebackRatio"
          value={form.chargebackRatio}
          onChange={handleChange}
        />
      </Field>

      <Field label="Status">
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
        </select>
      </Field>

      <Field label="Risk Level">
        <select name="riskLevel" value={form.riskLevel} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </Field>

      <div className="form-actions">
  <button
    type="submit"
    className="btn-primary"
    disabled={isInvalid || loading}
  >
    {loading
      ? "Saving..."
      : initialData
      ? "Save Changes"
      : "Add Merchant"}
  </button>

  <button
    type="button"
    className="btn"
    onClick={onClose}
  >
    Close
  </button>
</div>

    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
      {error && <span className="error">{error}</span>}
    </div>
    
  );
}
// {merchants.length === 0 && (
//   <div className="empty">No merchants found</div>
// )}
