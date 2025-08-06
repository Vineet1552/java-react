// src/pages/washer/PackageForm.jsx
import React, { useState, useEffect } from "react";

const PackageForm = ({ initial, onSubmit, submitLabel = "Save", onCancel }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    duration: ""
  });

  useEffect(() => {
    if (initial) setForm({
      name: initial.name ?? "",
      description: initial.description ?? "",
      price: initial.price ?? "",
      duration: initial.duration ?? ""
    });
  }, [initial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!form.name || !form.price || !form.duration) {
      alert("Please fill name, price and duration");
      return;
    }
    // Parse numeric fields
    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      duration: Number(form.duration)
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} className="form-control mb-2" placeholder="Name" />
      <textarea name="description" value={form.description} onChange={handleChange} className="form-control mb-2" placeholder="Description" rows={2} />
      <input name="price" value={form.price} onChange={handleChange} type="number" step="0.01" className="form-control mb-2" placeholder="Price" />
      <input name="duration" value={form.duration} onChange={handleChange} type="number" className="form-control mb-2" placeholder="Duration (hours)" />
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">{submitLabel}</button>
        {onCancel && <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
};

export default PackageForm;
