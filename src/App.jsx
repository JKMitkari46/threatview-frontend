import React from "react";
import CountryChart from "./components/CountryChart";
import WorldMap from "./components/WorldMap";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        ThreatView Dashboard
      </h1>

      {/* Section: Threats by Country */}
      <section style={{ marginBottom: "50px" }}>
        <CountryChart />
      </section>

      {/* Section: Global Threat Map */}
      <section>
        <WorldMap />
      </section>
    </div>
  );
}

export default App;