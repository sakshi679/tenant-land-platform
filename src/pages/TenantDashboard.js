import React, { useState, useEffect } from "react";
import MaintenanceForm from "../components/MaintenanceForm";
import RequestList from "../components/RequestList";
import PaymentTracker from "../components/PaymentTracker";

function TenantDashboard() {
  const [requests, setRequests] = useState([]);

  // Load requests from localStorage on mount
  useEffect(() => {
    const savedRequests = JSON.parse(localStorage.getItem("maintenanceRequests")) || [];
    setRequests(savedRequests);
  }, []);

  // Save requests to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("maintenanceRequests", JSON.stringify(requests));
  }, [requests]);

  const addRequest = (newRequest) => {
    const requestObj = { text: newRequest, status: "Pending" };
    setRequests([...requests, requestObj]);
  };

  return (
    <div className="page">
      <h2>Tenant Dashboard</h2>
      <MaintenanceForm addRequest={addRequest} />
      <RequestList requests={requests} />
      <PaymentTracker role="tenant" />
    </div>
  );
}

export default TenantDashboard;
