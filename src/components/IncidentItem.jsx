import React from "react";

const IncidentItem = ({ incident, onEdit, onDelete }) => {
  return (
    <div className="card">
      <h3>{incident.title}</h3>
      <p>{incident.description}</p>

      <p>
        Severity:
        <span className={`badge ${incident.severity}`}>
          {incident.severity}
        </span>
      </p>
      <p>Status: {incident.status}</p>
      <p><small>{incident.createdAt}</small></p>

      <button onClick={() => onEdit(incident)}>Edit</button>
      <button className="delete" onClick={() => onDelete(incident.id)}>
        Delete
      </button>
    </div>
  );
};

export default IncidentItem;
