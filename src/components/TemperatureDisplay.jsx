import { toFahrenheit } from "../utils/temperature";

const TemperatureDisplay = ({ label, temperature, unit }) => {
    const value = temperature == null
        ? "--"
        : (unit === "F"
            ? toFahrenheit(temperature)
            : temperature).toFixed(2);

    return (
        <div className="temperature-display">
            <h2>{label}</h2>
            <p>{value} °{unit}</p>
        </div>
    );
};

export default TemperatureDisplay;