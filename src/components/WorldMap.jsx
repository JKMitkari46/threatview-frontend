import React, { useEffect, useState } from "react";
import axios from "axios";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl =
  "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

function WorldMap() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/stats/countries")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  const countryMap = {};
  data.forEach(d => {
    countryMap[d.country] = d.count;
  });

  return (
    <div>
      <h2>Global Threat Map</h2>
      <ComposableMap>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map(geo => {
              const count = countryMap[geo.properties.NAME] || 0;

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={count > 10 ? "#FF5733" : "#DDD"}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
}

export default WorldMap;