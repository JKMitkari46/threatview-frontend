import { useEffect, useState } from "react";
import { getCountries } from "../api/api";

function CountryChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCountries()
      .then(res => {
        console.log(res.data);
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to fetch data");
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Country Data</h2>

      {loading && <p>Loading data...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <ul>
          {data.map((item, index) => (
            <li key={index}>
              {item.country} → {item.count}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CountryChart;