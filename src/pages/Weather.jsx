import React, { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./Weather.css";

const PRESET_LOCATIONS = [
  { lat: 22.7196, lon: 75.8577, name: "Indore" },
  { lat: 25.5941, lon: 85.1376, name: "Patna" },
  { lat: 25.5357, lon: 87.5719, name: "Katihar" },
  { lat: 23.2599, lon: 77.4126, name: "Bhopal" },
  { lat: 28.6139, lon: 77.209, name: "New Delhi" },
  { lat: 18.5204, lon: 73.8567, name: "Pune" },
];

// --- Weather Code Helper ---
const decodeWeather = (code) => {
  if (code === 0) return { text: "Clear sky", icon: "☀️" };
  if (code === 1 || code === 2) return { text: "Partly cloudy", icon: "⛅" };
  if (code === 3) return { text: "Overcast", icon: "☁️" };
  if (code >= 45 && code <= 48) return { text: "Fog / Mist", icon: "🌫️" };
  if (code >= 51 && code <= 67) return { text: "Light Rain", icon: "🌦️" };
  if (code >= 71 && code <= 77) return { text: "Snow", icon: "❄️" };
  if (code >= 80 && code <= 82) return { text: "Rain showers", icon: "🌧️" };
  if (code >= 95) return { text: "Thunderstorm", icon: "⛈️" };
  return { text: "Clear sky", icon: "☀️" };
};

// --- Reverse Geocoding (Nominatim) ---
const reverseGeocode = async (lat, lon) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
    );
    const data = await res.json();
    const addr = data.address || {};
    return (
      addr.village ||
      addr.town ||
      addr.city ||
      addr.county ||
      `Farm (${lat.toFixed(2)}, ${lon.toFixed(2)})`
    );
  } catch {
    return `Farm (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
  }
};

// Custom Green Dot Icon
const greenDotIcon = L.divIcon({
  className: "custom-farm-pin",
  html: `<div style="width:16px;height:16px;background:#248a52;border:3px solid #fff;border-radius:50%;box-shadow:0 0 6px rgba(0,0,0,0.4);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const Weather = () => {
  const [activeTab, setActiveTab] = useState("farm-forecast");
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState({
    lat: 22.7196,
    lon: 75.8577,
    name: "Indore",
  });
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  // --- Fetch Live Weather & Soil Data from Open-Meteo ---
  const fetchFarmWeather = async (lat, lon) => {
    setLoading(true);
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
      `&hourly=soil_moisture_3_to_9cm` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,et0_fao_evapotranspiration` +
      `&timezone=auto`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setWeatherData(data);
    } catch (error) {
      console.error("Weather fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- Initialize Interactive Map ---
  useEffect(() => {
    if (activeTab !== "farm-forecast" || !mapRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapRef.current).setView([location.lat, location.lon], 10);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(map);

      const farmMarker = L.marker([location.lat, location.lon], {
        icon: greenDotIcon,
      }).addTo(map);
      markerRef.current = farmMarker;

      map.on("click", async (e) => {
        const { lat, lng } = e.latlng;
        const placeName = await reverseGeocode(lat, lng);
        setLocation({ lat, lon: lng, name: placeName });
      });

      mapInstanceRef.current = map;
      setTimeout(() => map.invalidateSize(), 100);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [activeTab]);

  // Update map marker & fetch weather whenever location changes
  useEffect(() => {
    fetchFarmWeather(location.lat, location.lon);
    if (mapInstanceRef.current && markerRef.current) {
      mapInstanceRef.current.setView([location.lat, location.lon], 10);
      markerRef.current.setLatLng([location.lat, location.lon]);
    }
  }, [location.lat, location.lon]);

  // --- Event Handlers ---
  const handlePresetChange = (e) => {
    const [lat, lon, name] = e.target.value.split(",");
    setLocation({ lat: parseFloat(lat), lon: parseFloat(lon), name });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query
        )}&count=1&language=en&format=json`
      );
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        const place = data.results[0];
        setLocation({
          lat: place.latitude,
          lon: place.longitude,
          name: place.name,
        });
      } else {
        alert("Location not found. Try another village or city name.");
      }
    } catch {
      alert("Unable to search location right now.");
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const name = await reverseGeocode(lat, lon);
        setLocation({ lat, lon, name });
      },
      () => {
        alert("Location permission denied.");
      }
    );
  };

  // --- Derived Display Values ---
  const curr = weatherData?.current;
  const decodedCurr = curr
    ? decodeWeather(curr.weather_code)
    : { text: "Loading...", icon: "☀️" };

  const currentHourPrefix = weatherData?.current?.time?.slice(0, 13);
  const hourIndex = weatherData?.hourly?.time?.findIndex((t) =>
    t.startsWith(currentHourPrefix)
  );
  const smVal =
    hourIndex >= 0
      ? weatherData.hourly.soil_moisture_3_to_9cm[hourIndex]
      : 0.15;
  let smLabel = "Moderate";
  if (smVal < 0.12) smLabel = "Dry";
  else if (smVal > 0.25) smLabel = "Wet";

  const daily = weatherData?.daily;
  const rain3d = daily
    ? (
        daily.precipitation_sum[0] +
        daily.precipitation_sum[1] +
        daily.precipitation_sum[2]
      ).toFixed(1)
    : "0.0";
  const et03d = daily
    ? (
        daily.et0_fao_evapotranspiration[0] +
        daily.et0_fao_evapotranspiration[1] +
        daily.et0_fao_evapotranspiration[2]
      ).toFixed(1)
    : "0.0";
  const deficit = Math.max(0, Math.round(parseFloat(et03d) - parseFloat(rain3d)));

  return (
    <div className="weather-page">
      <div className="container">
        {/* Header */}
        <div className="header">
          <div>
            <h1 className="brand-title">AgriMitra Weather</h1>
            <p className="brand-subtitle">
              Weather for farmers · IMD and Open-Meteo data
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="tabs">
          <button
            className={`tab-btn ${activeTab === "farm-forecast" ? "active" : ""}`}
            onClick={() => setActiveTab("farm-forecast")}
          >
            Farm forecast (Open-Meteo)
          </button>
          <button
            className={`tab-btn ${activeTab === "current-imd" ? "active" : ""}`}
            onClick={() => setActiveTab("current-imd")}
          >
            Current weather (IMD)
          </button>
          <button
            className={`tab-btn ${activeTab === "city-imd" ? "active" : ""}`}
            onClick={() => setActiveTab("city-imd")}
          >
            City forecast (IMD)
          </button>
          <button
            className={`tab-btn ${activeTab === "state-rainfall" ? "active" : ""}`}
            onClick={() => setActiveTab("state-rainfall")}
          >
            State rainfall (IMD)
          </button>
        </nav>

        {/* TAB 1: FARM FORECAST (OPEN-METEO) */}
        {activeTab === "farm-forecast" && (
          <section className="tab-panel active">
            <div className="controls-row">
              <form className="search-wrapper" onSubmit={handleSearch}>
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search village, town or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>

              <div className="location-dropdown-group">
                <span>Location</span>
                <select
                  value={`${location.lat},${location.lon},${location.name}`}
                  onChange={handlePresetChange}
                >
                  {PRESET_LOCATIONS.map((loc) => (
                    <option
                      key={loc.name}
                      value={`${loc.lat},${loc.lon},${loc.name}`}
                    >
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="gps-btn"
                onClick={handleUseMyLocation}
              >
                <span>📍</span> <span>Use my location</span>
              </button>
            </div>

            {/* Selected Location Card */}
            <div className="location-banner">
              <span className="pin-icon">📍</span>
              <div>
                <div className="loc-name">{location.name}</div>
                <div className="loc-coords">
                  {location.lat.toFixed(2)}, {location.lon.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Interactive Leaflet Map */}
            <div className="map-wrapper">
              <div id="farmMap" ref={mapRef}></div>
            </div>
            <p className="map-hint">
              Click anywhere on the map to see the weather for that farm location.
            </p>

            {/* Current Weather Card */}
            <div className="current-weather-card">
              <div className="temp-main">
                <div className="weather-big-icon">{decodedCurr.icon}</div>
                <div>
                  <div className="temp-value">
                    {loading || !curr
                      ? "--°C"
                      : `${Math.round(curr.temperature_2m)}°C`}
                  </div>
                  <div className="temp-desc">
                    {decodedCurr.text} · {location.name}
                  </div>
                </div>
              </div>

              <div className="weather-metrics">
                <div className="metric-item">
                  <span className="metric-label">Humidity</span>
                  <span className="metric-val">
                    {curr ? `${curr.relative_humidity_2m}%` : "--"}
                  </span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Wind</span>
                  <span className="metric-val">
                    {curr ? `${Math.round(curr.wind_speed_10m)} km/h` : "--"}
                  </span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Rain now</span>
                  <span className="metric-val">
                    {curr ? `${curr.precipitation} mm` : "--"}
                  </span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Soil moisture (3–9 cm)</span>
                  <span className="metric-val">
                    {smLabel} ({smVal.toFixed(2)} m³/m³)
                  </span>
                </div>
              </div>
            </div>

            {/* Irrigation Advisory Box */}
            <div className="irrigation-card">
              <div className="irrigation-title">
                {deficit >= 8
                  ? "💧 Irrigate in the next 1–2 days"
                  : "✅ Soil moisture adequate — no urgent irrigation needed"}
              </div>
              <div className="irrigation-sub">
                {deficit >= 8
                  ? `Next 3 days: rain ${rain3d} mm, crop water loss (ET₀) ${et03d} mm. Water deficit of about ${deficit} mm.`
                  : `Next 3 days: rain ${rain3d} mm, crop water loss (ET₀) ${et03d} mm. Water deficit is low (${deficit} mm).`}
              </div>
            </div>

            {/* 7-Day Forecast */}
            <h2 className="section-heading">7-day forecast</h2>
            <div className="forecast-grid">
              {daily &&
                daily.time.slice(0, 7).map((dateStr, i) => {
                  const dateObj = new Date(dateStr);
                  let dayTitle = dateObj.toLocaleDateString("en-IN", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  });
                  if (i === 0) dayTitle = "Today";
                  if (i === 1) dayTitle = "Tomorrow";

                  const wInfo = decodeWeather(daily.weather_code[i]);
                  const maxT = Math.round(daily.temperature_2m_max[i]);
                  const minT = Math.round(daily.temperature_2m_min[i]);
                  const rainMm = Math.round(daily.precipitation_sum[i]);
                  const rainProb = daily.precipitation_probability_max[i] ?? 0;
                  const windMax = Math.round(daily.wind_speed_10m_max[i]);
                  const isGoodSpray = windMax < 15 && rainMm < 2;

                  return (
                    <div className="day-card" key={dateStr}>
                      <div>
                        <div className="day-name">{dayTitle}</div>
                        <div className="day-icon">{wInfo.icon}</div>
                        <div className="day-cond">{wInfo.text}</div>
                        <div className="day-temps">
                          {maxT}° <span>/ {minT}°</span>
                        </div>
                        <div className="day-meta">
                          <div>
                            💧 {rainMm} mm · {rainProb}%
                          </div>
                          <div>💨 {windMax} km/h</div>
                        </div>
                      </div>
                      <div
                        className={`spray-badge ${
                          isGoodSpray ? "spray-good" : "spray-avoid"
                        }`}
                      >
                        {isGoodSpray ? "✅ Good for spraying" : "⚠️ Avoid spraying"}
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        )}

        {/* TAB 2: CURRENT WEATHER (IMD) */}
        {activeTab === "current-imd" && (
          <section className="tab-panel active">
            <div className="imd-table-card">
              <h2 className="section-heading">
                IMD Automatic Weather Station (AWS) Observations
              </h2>
              <table>
                <thead>
                  <tr>
                    <th>Station</th>
                    <th>Max / Min Temp</th>
                    <th>24h Rainfall</th>
                    <th>Relative Humidity</th>
                    <th>Agromet Advisory</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Indore (MP)</strong>
                    </td>
                    <td>26.4°C / 14.8°C</td>
                    <td>0.0 mm</td>
                    <td>30%</td>
                    <td>Normal rabi crop growth; light irrigation advised.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Patna (Bihar)</strong>
                    </td>
                    <td>27.1°C / 13.5°C</td>
                    <td>0.0 mm</td>
                    <td>48%</td>
                    <td>Favourable weather for wheat sowing &amp; weeding.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Katihar (Bihar)</strong>
                    </td>
                    <td>26.8°C / 14.2°C</td>
                    <td>0.0 mm</td>
                    <td>54%</td>
                    <td>Morning mist possible; safe for foliar spray after 10 AM.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 3: CITY FORECAST (IMD) */}
        {activeTab === "city-imd" && (
          <section className="tab-panel active">
            <div className="imd-table-card">
              <h2 className="section-heading">IMD 5-Day District &amp; City Bulletin</h2>
              <table>
                <thead>
                  <tr>
                    <th>City</th>
                    <th>Day 1</th>
                    <th>Day 2</th>
                    <th>Day 3</th>
                    <th>Warning / Alert</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Indore</strong>
                    </td>
                    <td>Clear Sky (26°/15°)</td>
                    <td>Partly Cloudy (26°/16°)</td>
                    <td>Overcast (27°/16°)</td>
                    <td>No Warning (Green)</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Patna</strong>
                    </td>
                    <td>Mist in morning (27°/14°)</td>
                    <td>Mainly Clear (27°/14°)</td>
                    <td>Mainly Clear (28°/15°)</td>
                    <td>No Warning (Green)</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Katihar</strong>
                    </td>
                    <td>Shallow Fog (26°/14°)</td>
                    <td>Clear Sky (27°/14°)</td>
                    <td>Clear Sky (27°/15°)</td>
                    <td>No Warning (Green)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 4: STATE RAINFALL (IMD) */}
        {activeTab === "state-rainfall" && (
          <section className="tab-panel active">
            <div className="imd-table-card">
              <h2 className="section-heading">
                IMD State-wise Seasonal Rainfall Departure
              </h2>
              <table>
                <thead>
                  <tr>
                    <th>State / Subdivision</th>
                    <th>Actual Rainfall (mm)</th>
                    <th>Normal Rainfall (mm)</th>
                    <th>Departure (%)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Madhya Pradesh</strong>
                    </td>
                    <td>42.5 mm</td>
                    <td>45.0 mm</td>
                    <td>-6%</td>
                    <td>Normal</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Bihar</strong>
                    </td>
                    <td>38.2 mm</td>
                    <td>41.8 mm</td>
                    <td>-9%</td>
                    <td>Normal</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Maharashtra</strong>
                    </td>
                    <td>64.0 mm</td>
                    <td>58.5 mm</td>
                    <td>+9%</td>
                    <td>Normal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Footer Disclaimer */}
        <footer className="footer-note">
          Weather data:{" "}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open-Meteo.com
          </a>{" "}
          (CC BY 4.0). Spraying and irrigation tips are AgriMitra advice based on
          this forecast, not official IMD advisories.
        </footer>
      </div>
    </div>
  );
};

export default Weather;
