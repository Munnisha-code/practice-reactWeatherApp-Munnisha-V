import { useState } from "react";
import CityList from "./components/CityList";
import CityForecast from "./components/CityForecast";
import "./App.css";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Weather App</h1>

      {selectedCity ? (
        <CityForecast
          selectedCity={selectedCity}
          onBack={() => setSelectedCity(null)}
        />
      ) : (
        <CityList onSelectCity={setSelectedCity} />
      )}
    </div>
  );
}

export default App;