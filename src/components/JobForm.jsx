import React, { useState } from "react";

const initialForm = {
  title: "",
  company: "",
  location: "",
  type: "None",
  salary: "",
  description: "",
  lastDate: ""
};

function JobForm({ onAddJob }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.company) {
      alert("Title and Company are required");
      return;
    }
    onAddJob(form);
    setForm(initialForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#ffffff",
        borderRadius: "8px",
        padding: "1rem",
        marginTop: "1.5rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "0.75rem"
      }}
    >
      <input
        name="title"
        placeholder="Job title *"
        value={form.title}
        onChange={handleChange}
        style={{ padding: "0.4rem 0.6rem", borderRadius: "4px", border: "1px solid #d1d5db" }}
      />
      <input
        name="company"
        placeholder="Company *"
        value={form.company}
        onChange={handleChange}
        style={{ padding: "0.4rem 0.6rem", borderRadius: "4px", border: "1px solid #d1d5db" }}
      />
      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        style={{ padding: "0.4rem 0.6rem", borderRadius: "4px", border: "1px solid #d1d5db" }}
      />
      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        style={{ padding: "0.4rem 0.6rem", borderRadius: "4px", border: "1px solid #d1d5db" }}
      >
        <option>Full-time</option>
        <option>Part-time</option>
        <option>Internship</option>
        <option>Contract</option>
      </select>
      <input
  name="lastDate"
  type="date"
  value={form.lastDate}
  onChange={handleChange}
  placeholder="Last date to apply"
/>

      <input
        name="salary"
        placeholder="Salary range (e.g. 5-8 LPA)"
        value={form.salary}
        onChange={handleChange}
        style={{ padding: "0.4rem 0.6rem", borderRadius: "4px", border: "1px solid #d1d5db" }}
      />
      <textarea
        name="description"
        placeholder="Job description"
        value={form.description}
        onChange={handleChange}
        rows={3}
        style={{
          gridColumn: "1 / -1",
          padding: "0.4rem 0.6rem",
          borderRadius: "4px",
          border: "1px solid #d1d5db"
        }}
      />
      <button
        type="submit"
        style={{
          marginTop: "0.3rem",
          padding: "0.5rem 0.8rem",
          borderRadius: "4px",
          border: "none",
          background: "#16a34a",
          color: "#f9fafb",
          fontWeight: "600",
          cursor: "pointer",
          gridColumn: "1 / -1",
          maxWidth: "200px"
        }}
      >
        Post job
      </button>
    </form>
  );
}

export default JobForm;
