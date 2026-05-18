import React, { useEffect, useState } from "react";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
import Dashboard from "./components/Dashboard";
import "./styles/Lead.css";
import api from "./services/api";

function App() {
  const [leads, setLeads] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [stats, setStats] = useState({
    totalLeads: 0,
    interested: 0,
    notInterested: 0,
    converted: 0, 
  });

  //Fetch dashboard data
  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard");

      setStats(response.data);

    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Failed to fetch dashboard",
          "error"
      );
    }
  };
  // Fetch Leads
  const fetchLeads = async () => {
    try {
      const response = await api.get("/");

      setLeads(response.data.leads);
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Failed to fetch leads",
        "error"
      );
    }
  };

  // Message Handler
  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 3000);
  };

  // Add Lead
  const addLead = async (leadData) => {
    try {
      const response = await api.post("/", leadData);

      showMessage(response.data.message, "success");

      fetchLeads();

      fetchDashboard();
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Failed to add lead",
        "error"
      );
    }
  };

  // Update Status
  const updateStatus = async (id, status) => {
    try {
      const response = await api.patch(
        "/update_status",
        {
          id,
          status,
        }
      );

      showMessage(response.data.message, "success");

      fetchLeads();
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Failed to update status",
        "error"
      );
    }
  };

  // Delete Lead
  const deleteLead = async (id) => {
    try {
      const response = await api.delete(
        `/delete/${id}`
      );

      showMessage(response.data.message, "success");

      fetchLeads();

      fetchDashboard();
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Failed to delete lead",
        "error"
      );
    }
  };

  useEffect(() => {
    fetchLeads();
    fetchDashboard();
  }, []);

  return (
    <div className="container">
      <h1>Lead Management System</h1>

      <Dashboard stats={stats} />

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      <LeadForm addLead={addLead} />

      <LeadList
        leads={leads}
        updateStatus={updateStatus}
        deleteLead={deleteLead}
      />
    </div>
  );
}

export default App;