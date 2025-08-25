import React, { useState } from "react";

function PaymentTracker({ role }) {
  const [payments] = useState([
    { month: "August", status: "Paid" },
    { month: "September", status: "Due" },
  ]);

  return (
    <div className="card">
      <h3>{role === "tenant" ? "Your Rent Payments" : "All Tenant Payments"}</h3>
      <ul>
        {payments.map((p, i) => (
          <li key={i}>
            {p.month} - <span className={p.status.toLowerCase()}>{p.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PaymentTracker;
