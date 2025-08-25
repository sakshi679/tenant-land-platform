import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Tenant-Landlord Platform</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/tenant">Tenant</Link>
        <Link to="/landlord">Landlord</Link>
        <Link to="/chat">Chat</Link>
      </div>
    </nav>
  );
}

export default Navbar;
