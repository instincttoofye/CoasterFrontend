import { useState } from "react";
import { useTemperature } from "./hooks/useTemperature";
import TemperatureDisplay from "./components/TemperatureDisplay";
import "./App.css";

const App = () => {
    const { temperature, connected } = useTemperature();
    const [unit, setUnit] = useState("F");

    return (
      <main className="dashboard">
          <header className="dashboard-header">
              <h1>Smart Coaster</h1>
              <span>Gong Fu Temperature Monitor</span>
          </header>
  
          <TemperatureDisplay
              label="Pitcher Temperature"
              temperature={temperature?.objectTemp}
              unit={unit}
          />
  
          <div className={`connection-status ${
              connected ? "connected" : "disconnected"
          }`}>
              <span className="status-dot" />
              {connected ? "Coaster connected" : "Coaster disconnected"}
          </div>
  
          <div className="unit-selector">
              <button
                  className={unit === "C" ? "active" : ""}
                  onClick={() => setUnit("C")}
              >
                  °C
              </button>
  
              <button
                  className={unit === "F" ? "active" : ""}
                  onClick={() => setUnit("F")}
              >
                  °F
              </button>
          </div>
  
          <footer className="dashboard-footer">
              Live infrared temperature monitoring
          </footer>
      </main>
  );
};

export default App;