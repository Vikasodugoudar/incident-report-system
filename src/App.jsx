import React, { useEffect, useState } from "react";
import IncidentForm from "./components/IncidentForm";
import IncidentList from "./components/IncidentList";
import Dashboard from "./components/Dashboard";
import SearchFilter from "./components/SearchFilter";

function App() {
  const [incidents, setIncidents] = useState([]);
  const [editIncident, setEditIncident] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("incidents")) || [];
    setIncidents(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("incidents", JSON.stringify(incidents));
  }, [incidents]);

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  const filteredIncidents = incidents.filter(i =>
    i.title.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "" || i.status === filter)
  );

  return (
    <div className="container">
      <h1>
        <i className="fa-solid fa-triangle-exclamation"></i> Incident Report System
      </h1>

      <button className="dark-toggle" onClick={() => setDark(!dark)}>
        <i className="fa-solid fa-moon"></i> Toggle Dark Mode
      </button>

      <Dashboard incidents={incidents} />

      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
      />

      <IncidentForm
        addIncident={(i) => setIncidents([...incidents, i])}
        updateIncident={(u) =>
          setIncidents(incidents.map(i => i.id === u.id ? u : i))
        }
        editIncident={editIncident}
        setEditIncident={setEditIncident}
      />

      <IncidentList
        incidents={filteredIncidents}
        onEdit={setEditIncident}
        onDelete={(id) =>
          setIncidents(incidents.filter(i => i.id !== id))
        }
      />
    </div>
  );
}

export default App;
