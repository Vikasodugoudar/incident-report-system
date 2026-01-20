import React from "react";

const Dashboard = ({ incidents }) => {
  const open = incidents.filter(i => i.status === "Open").length;
  const resolved = incidents.filter(i => i.status === "Resolved").length;

  return (
    <div className="dashboard">
      <div className="dash-card open">
        <i className="fa-solid fa-folder-open"></i>
        <h3>{open}</h3>
        <p>Open</p>
      </div>

      <div className="dash-card resolved">
        <i className="fa-solid fa-check-circle"></i>
        <h3>{resolved}</h3>
        <p>Resolved</p>
      </div>
    </div>
  );
};

export default Dashboard;
