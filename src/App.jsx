import React, { useState, useEffect } from "react";
import './App.css'

function App() {
  const [city, setCity] = useState("Thrissur");
  const [url, setUrl] = useState(`https://api.openweathermap.org/data/2.5/weather?q=Thrissur&appid=8ac5c4d57ba6a4b3dfcf622700447b1e&units=metric`);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) return;

    setError("");
    setData(null);

    fetch(url)
      .then((res) => res.json())
      .then((result) => {
        if (result.cod !== 200) {
          setError("City not found!");
          return;
        }

        if (result.name.toLowerCase() !== city.toLowerCase()) {
          setError("Exact city not match!");
          return;
        }
        setData(result);
      })
      .catch(() => {
        setError("Something went wrong!");
      });
  }, [url]);

  const handleSearch = () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }
    setUrl(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8ac5c4d57ba6a4b3dfcf622700447b1e&units=metric`
    );
  };

  return (
    <div className='container-fluid'>
      <h1 style={{
        textAlign: "center",
        color: "white", fontSize: '40px'
      }}>Weather App</h1>
      <div className='weather'>
        <div className='search'>
          <input
            type="text" onChange={(event) => setCity(event.target.value)}
            placeholder="Enter city"
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {data && (
          <>
            <h1>{data.main.temp}°C</h1>
            <h2>{data.name}, {data.sys.country}</h2>
            <div className='details'>
              <ul className="list-group">
                <li className="list-group-item">
                  <img
                    src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                    alt={data.weather[0].description}
                  />
                </li>
                <li className="list-group-item text-capitalize">
                  <strong>Condition:</strong> {data.weather[0].description}
                </li>
                <li className="list-group-item">
                  <strong>Humidity:</strong> {data.main.humidity}%
                </li>
                <li className="list-group-item">
                  <strong>Wind Speed:</strong> {data.wind.speed} m/s
                </li>

              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}


export default App
