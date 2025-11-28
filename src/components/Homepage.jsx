import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Homepage = function () {
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) navigate(`/weather/${city}`);
  };

  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4">Meteo Personalizzato</h1>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          className="border p-2 rounded"
          placeholder="Inserisci una città"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          type="submit"
        >
          Cerca
        </button>
      </form>
    </div>
  );
};

export default Homepage;
