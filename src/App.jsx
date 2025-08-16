import { useState, useEffect } from "react";
import "./App.css";

import sunIcon from "./assets/sun.png";
import windIcon from "./assets/wind.png";
import humidityIcon from "./assets/humidity.png";

function App() {
  const [city, setCity] = useState("Chennai");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const API_KEY = "2f31dc27df69ae978202990e58acf3b4";

  // Function to fetch weather
  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=Metric`
      );
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  // Auto-fetch when city changes (with debounce)
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchWeather(city);
    }, 600); // wait 600ms after typing stops
    return () => clearTimeout(delay);
  }, [city]);

  return (
    <div className="app">
      {/* Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={() => fetchWeather(city)}>🔍</button>
      </div>

      {/* Weather Card */}
      {weather && (
        <div className="weather-card">
          <img src={sunIcon} alt="Weather" className="weather-icon" />
          <h2>{Math.round(weather.main.temp)}°C</h2>
          <h3>{weather.name.toUpperCase()}</h3>
          <p>{weather.sys.country}</p>

          <div className="coords">
            <div>
              <span>latitude</span>
              <p>{weather.coord.lat}</p>
            </div>
            <div>
              <span>longitude</span>
              <p>{weather.coord.lon}</p>
            </div>
          </div>

          <div className="details">
            <div className="humidity">
              <img src={humidityIcon} alt="humidity" />
              <p>{weather.main.humidity}%<br />Humidity</p>
            </div>
            <div className="wind">
              <img src={windIcon} alt="wind" />
              <p>{weather.wind.speed} km/h<br />Wind Speed</p>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && <p style={{ color: "red", marginTop: "20px" }}>{error}</p>}
    </div>
  );
}

export default App;
