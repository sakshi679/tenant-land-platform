import React from "react";

function RequestList({ requests, landlord }) {
  return (
    <div className="card">
      <h3>{landlord ? "All Maintenance Requests" : "Your Requests"}</h3>
      {requests.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        <ul>
          {requests.map((r, index) => (
            <li key={index}>
              <strong>{r.type}</strong> ({r.urgency}) - {r.description}  
              <span className={`status ${r.status.toLowerCase()}`}>
                {r.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RequestList;
