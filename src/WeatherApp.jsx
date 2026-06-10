import { useEffect, useState } from "react";

function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [name, setName] = useState("");
  const [city, setCity] = useState(
    localStorage.getItem("lastCity") || "Colombo",
  );
  const [error, setError] = useState(null);
  const API_KEY = process.env.REACT_APP_API_KEY;
  const API_KEY = "eef1ef803b17dc99aab60c9e3366aa75";

  useEffect(() => {
    localStorage.setItem("lastCity", city);
    setError(null);
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`,
    )
      .then((response) => {
        console.log(response);

        if (!response.ok) throw new Error("Can't find this city!");
        return response.json();
      })
      .then((data) => {
        setWeather(data);
        console.log(data);
      })
      .catch((err) => setError(err.message));
  }, [city]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Weather App</h2>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            className="border p-2 rounded-lg w-full outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter city name"
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setCity(name);
            }}
          />
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            onClick={() => setCity(name)}
          >
            Submit
          </button>
        </div>

        {error ? (
          <p className="text-red-500 font-semibold">{error}</p>
        ) : weather ? (
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold">{weather.name}</h2>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
              className="mx-auto"
            />
            <p
              className={`text-5xl font-bold ${
                Math.round(weather.main.temp - 273.15) > 30
                  ? "text-red-600"
                  : "text-blue-600"
              }`}
            >
              {Math.round(weather.main.temp - 273.15)}°C
            </p>
            <p className="text-gray-500 capitalize">
              {weather.weather[0].description}
            </p>
          </div>
        ) : (
          <p className="text-gray-400 animate-pulse">Searching...</p>
        )}
      </div>
    </div>
  );
}

export default WeatherApp;
