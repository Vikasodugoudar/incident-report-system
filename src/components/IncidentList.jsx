import React from "react";
import IncidentItem from "./IncidentItem";

const IncidentList = ({ incidents, onEdit, onDelete }) => {
  if (incidents.length === 0) {
    return <p>No incidents reported.</p>;
  }

  return (
    <>
      <h2>Incident Records</h2>
      {incidents.map((incident) => (
        <IncidentItem
          key={incident.id}
          incident={incident}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </>
  );
};

export default IncidentList;
