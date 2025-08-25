import React, { useState, useEffect } from "react";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState("");

  useEffect(() => {
    const savedPayments = JSON.parse(localStorage.getItem("rentPayments")) || [];
    setPayments(savedPayments);
  }, []);

  useEffect(() => {
    localStorage.setItem("rentPayments", JSON.stringify(payments));
  }, [payments]);

  const handleAddPayment = () => {
    if (!amount || !month) return;
    const payment = {
      id: Date.now(),
      month,
      amount,
      date: new Date().toLocaleDateString()
    };
    setPayments([...payments, payment]);
    setAmount("");
    setMonth("");
  };

  return (
    <div>
      <h2>Rent Payments</h2>
      <input
        type="text"
        placeholder="Month (e.g., August 2025)"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount (e.g., 15000)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleAddPayment}>Add Payment</button>

      <ul>
        {payments.map((p) => (
          <li key={p.id}>
            {p.month} - ₹{p.amount} (Paid on {p.date})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Payments;
