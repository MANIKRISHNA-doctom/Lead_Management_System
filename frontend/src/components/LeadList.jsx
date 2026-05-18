import React from "react";
import '../styles/LeadList.css';
function LeadList({ leads, updateStatus, deleteLead }) {
  return (
    <div className="lead-list">
      <h2>Leads List</h2>

      {leads.length === 0 ? (
        <p>No Leads Found</p>
      ) : (
        <div className="lead-container">
          {leads.map((lead) => (
            <div className="lead-card" key={lead.id}>
              <h3>{lead.name}</h3>

              <p>
                <strong>Phone:</strong> {lead.phone}
              </p>

              <p>
                <strong>Source:</strong> {lead.source}
              </p>

              <p>
                <strong>Current Status:</strong> {lead.status}
              </p>

              <select
                value={lead.status}
                onChange={(e) =>
                  updateStatus(lead.id, e.target.value)
                }
              >
                <option value="Interested">
                  Interested
                </option>

                <option value="Not Interested">
                  Not Interested
                </option>

                <option value="Converted">
                  Converted
                </option>
              </select>

              <button
                className="delete-btn"
                onClick={() => deleteLead(lead.id)}
              >
                Delete Lead
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LeadList;