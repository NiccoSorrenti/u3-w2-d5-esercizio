import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const Details = function () {
  const API_KEY = '4581ed4a75ffef0475104ebe50dad4bb';

  const { city } = useParams();
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    // Fetch current weather
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=it`
    )
      .then((res) => res.json())
      .then((data) => setCurrentWeather(data));

    // Fetch 5-day forecast
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=it`
    )
      .then((res) => res.json())
      .then((data) => {
        // Filter every 24 hours (API gives 3h interval, 8 entries per day)
        const daily = data.list.filter((_, i) => i % 8 === 0);
        setForecast(daily);
      });
  }, [city]);

  if (!currentWeather) return <p className="p-6">Caricamento...</p>;
  console.log(currentWeather);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">Meteo a {city}</h2>

      <div className="mb-6 bg-gray-100 p-4 rounded shadow">
        <p className="text-xl">{currentWeather.weather[0].description}</p>
        <p className="text-lg">Temperatura: {currentWeather.main.temp}°C</p>
        <p>Umidità: {currentWeather.main.humidity}%</p>
        <p>Vento: {currentWeather.wind.speed} m/s</p>
      </div>

      <h3 className="text-xl font-bold mb-2">
        Previsioni per i prossimi giorni
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {forecast.map((day, idx) => (
          <div key={idx} className="bg-white p-4 rounded shadow">
            <p className="font-bold">{day.dt_txt.split(' ')[0]}</p>
            <p>{day.weather[0].description}</p>
            <p>Temp: {day.main.temp}°C</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Details;
