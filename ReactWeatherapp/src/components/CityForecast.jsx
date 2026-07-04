

import { useState, useEffect, useRef } from "react";


const weatherData = {
  NewYork: {
    summary: "Sunny, 25°C",
    details: "Clear skies throughout the day with mild temperatures.",
  },
  London: {
    summary: "Cloudy, 18°C",
    details: "Overcast with occasional light rain in the afternoon.",
  },
  Tokyo: {
    summary: "Rainy, 22°C",
    details: "Continuous rain expected throughout the day.",
  },
};

function CityForecast({ selectedCity, onBack }) {
  const [forecast, setForecast] = useState(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    if (!selectedCity) return;

    const timer = setTimeout(() => {
      const data = weatherData[selectedCity];

      data
        ? setForecast(data)
        : setForecast({
            summary: "City not found",
            details: "No weather information available.",
          });
    }, 300);

    return () => clearTimeout(timer);
  }, [selectedCity]);

  const scrollToDetails = () => {
    detailsRef.current.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="forecast">
      <h2>Weather Forecast for {selectedCity}</h2>

      {forecast ? (
        <>
          <h3>{forecast.summary}</h3>

          <button onClick={scrollToDetails}>View Details</button>

          <button onClick={onBack}>Back</button>

          <div ref={detailsRef} className="details">
            <h3>Details</h3>
            <p>{forecast.details}</p>
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default CityForecast;