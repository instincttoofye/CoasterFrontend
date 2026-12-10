import { useState } from "react";
import { useTemperature } from "./hooks/useTemperature";
import TemperatureDisplay from "./components/TemperatureDisplay";

const App = () => {
    const { temperature, connected } = useTemperature();
    const [unit, setUnit] = useState("F");

    return (
        <div>
            <h1>Smart Coaster</h1>

            <p>{connected ? "Connected" : "Disconnected"}</p>

            <button onClick={() => setUnit(unit === "F" ? "C" : "F")}>
                Switch to °{unit === "F" ? "C" : "F"}
            </button>

            <TemperatureDisplay
                label="Object Temperature"
                temperature={temperature?.objectTemp}
                unit={unit}
            />

            <TemperatureDisplay
                label="Ambient Temperature"
                temperature={temperature?.ambientTemp}
                unit={unit}
            />
        </div>
    );
};

export default App;