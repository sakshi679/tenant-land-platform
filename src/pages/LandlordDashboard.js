import React, { useState, useEffect } from "react";
import RequestList from "../components/RequestList";
import PaymentTracker from "../components/PaymentTracker";

function LandlordDashboard() {
  const [requests, setRequests] = useState([]);

  const loadRequests = () => {
    const savedRequests =
      JSON.parse(localStorage.getItem("maintenanceRequests")) || [];
    setRequests(savedRequests);
  };

  useEffect(() => {
    loadRequests();

    window.addEventListener("storage", loadRequests);

    return () => {
      window.removeEventListener("storage", loadRequests);
    };
  }, []);

  return (
    <div className="page">
      <h2>Landlord Dashboard</h2>
      <RequestList requests={requests} landlord />
      <PaymentTracker role="landlord" />
    </div>
  );
}

export default LandlordDashboard;
