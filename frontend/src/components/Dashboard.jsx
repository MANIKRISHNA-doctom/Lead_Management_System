import React from "react";
import '../styles/Dashboard.css';
function Dashboard({ stats }) {
  return (
    <div className="dashboard">

      <div className="dashboard-card">
        <h3>Total Leads</h3>
        <p>{stats.totalLeads}</p>
      </div>

      <div className="dashboard-card interested">
        <h3>Interested</h3>
        <p>{stats.interested}</p>
      </div>

      <div className="dashboard-card not-interested">
        <h3>Not Interested</h3>
        <p>{stats.notInterested}</p>
      </div>

      <div className="dashboard-card converted">
        <h3>Converted</h3>
        <p>{stats.converted}</p>
      </div>

    </div>
  );
}

export default Dashboard;