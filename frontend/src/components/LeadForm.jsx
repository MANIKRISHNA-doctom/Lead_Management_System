import React, { useState } from "react";
import '../styles/LeadForm.css'
function LeadForm({ addLead }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    source: "Call",
    status: "Interested",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addLead(formData);

    setFormData({
      name: "",
      phone: "",
      source: "Call",
      status: "Interested",
    });
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="phone"
        placeholder="Enter Phone"
        value={formData.phone}
        onChange={handleChange}
        pattern="[0-9]{10}"
        required
      />

      <select
        name="source"
        value={formData.source}
        onChange={handleChange}
      >
        <option value="Call">Call</option>
        <option value="WhatsApp">WhatsApp</option>
        <option value="Field">Field</option>
      </select>

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option value="Interested">Interested</option>

        <option value="Not Interested">
          Not Interested
        </option>

        <option value="Converted">Converted</option>
      </select>

      <button type="submit">Add Lead</button>
    </form>
  );
}

export default LeadForm;