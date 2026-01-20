import React, { useEffect, useState } from "react";
import IncidentForm from "./components/IncidentForm";
import IncidentList from "./components/IncidentList";

function App() {
  const [incidents, setIncidents] = useState([]);
  const [editIncident, setEditIncident] = useState(null);

  // Load incidents from LocalStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("incidents")) || [];
    setIncidents(data);
  }, []);

  // Save incidents to LocalStorage
  useEffect(() => {
    localStorage.setItem("incidents", JSON.stringify(incidents));
  }, [incidents]);

  const addIncident = (incident) => {
    setIncidents([...incidents, incident]);
  };

  const updateIncident = (updatedIncident) => {
    setIncidents(
      incidents.map((i) =>
        i.id === updatedIncident.id ? updatedIncident : i
      )
    );
  };

  const deleteIncident = (id) => {
    setIncidents(incidents.filter((i) => i.id !== id));
  };

  return (
    <div className="container">
      <h1>Incident Report System</h1>

      <IncidentForm
        addIncident={addIncident}
        updateIncident={updateIncident}
        editIncident={editIncident}
        setEditIncident={setEditIncident}
      />

      <IncidentList
        incidents={incidents}
        onEdit={setEditIncident}
        onDelete={deleteIncident}
      />
    </div>
  );
}

export default App;
