import React, { useState, useEffect } from "react";

function Maintenance() {
  const [requests, setRequests] = useState([]);
  const [newRequest, setNewRequest] = useState("");

  useEffect(() => {
    const savedRequests = JSON.parse(localStorage.getItem("maintenanceRequests")) || [];
    setRequests(savedRequests);
  }, []);

  useEffect(() => {
    localStorage.setItem("maintenanceRequests", JSON.stringify(requests));
  }, [requests]);

  const handleAddRequest = () => {
    if (!newRequest.trim()) return;
    const request = {
      id: Date.now(),
      text: newRequest,
      status: "Pending"
    };
    setRequests([...requests, request]);
    setNewRequest("");
  };

  const handleUpdateStatus = (id) => {
    const updated = requests.map((r) =>
      r.id === id ? { ...r, status: r.status === "Pending" ? "Resolved" : "Pending" } : r
    );
    setRequests(updated);
  };

  return (
    <div>
      <h2>Maintenance Requests</h2>
      <input
        type="text"
        placeholder="Enter request (e.g., Fix leaking tap)"
        value={newRequest}
        onChange={(e) => setNewRequest(e.target.value)}
      />
      <button onClick={handleAddRequest}>Add Request</button>

      <ul>
        {requests.map((r) => (
          <li key={r.id}>
            {r.text} - <strong>{r.status}</strong>
            <button onClick={() => handleUpdateStatus(r.id)}>
              Mark {r.status === "Pending" ? "Resolved" : "Pending"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Maintenance;
