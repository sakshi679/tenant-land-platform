import React, { useState } from "react";

function MaintenanceForm({ addRequest }) {
  const [type, setType] = useState("Plumbing");
  const [urgency, setUrgency] = useState("Low");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description) return;

    const newRequest = { type, urgency, description, status: "Pending" };

    addRequest(newRequest);

    const savedRequests =
      JSON.parse(localStorage.getItem("maintenanceRequests")) || [];
    savedRequests.push(newRequest);
    localStorage.setItem("maintenanceRequests", JSON.stringify(savedRequests));

    setType("Plumbing");
    setUrgency("Low");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Report Maintenance Issue</h3>

      <label>Type:</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Plumbing</option>
        <option>Electrical</option>
        <option>General</option>
      </select>

      <label>Urgency:</label>
      <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <label>Description:</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default MaintenanceForm;
