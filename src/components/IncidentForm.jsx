import React, { useEffect, useState } from "react";

const IncidentForm = ({
  addIncident,
  updateIncident,
  editIncident,
  setEditIncident
}) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    severity: "Low",
    status: "Open"
  });

  useEffect(() => {
    if (editIncident) {
      setForm(editIncident);
    }
  }, [editIncident]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.description) {
      alert("All fields required");
      return;
    }

    if (form.id) {
      updateIncident(form);
    } else {
      addIncident({
        ...form,
        id: Date.now(),
        createdAt: new Date().toLocaleString()
      });
    }

    setForm({
      title: "",
      description: "",
      severity: "Low",
      status: "Open"
    });

    setEditIncident(null);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>{form.id ? "Edit Incident" : "Add Incident"}</h2>

      <input
        name="title"
        placeholder="Incident Title"
        value={form.title}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Incident Description"
        value={form.description}
        onChange={handleChange}
      />

      <select name="severity" value={form.severity} onChange={handleChange}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
        <option>Critical</option>
      </select>

      <select name="status" value={form.status} onChange={handleChange}>
        <option>Open</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>

      <button type="submit">Save Incident</button>
    </form>
  );
};

export default IncidentForm;
