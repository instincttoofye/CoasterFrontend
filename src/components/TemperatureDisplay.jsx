import { toFahrenheit } from "../utils/temperature";

const TemperatureDisplay = ({ label, temperature, unit }) => {
    const radius = 130;
    const circumference = 2 * Math.PI * radius;

    const progress = temperature == null
        ? 0
        : Math.max(0, Math.min(1, temperature / 100));

    const offset = circumference * (1 - progress);

    const value = temperature == null
        ? "--"
        : (unit === "F"
            ? toFahrenheit(temperature)
            : temperature).toFixed(1);

    const color = temperature == null
        ? "#39473d"
        : temperature < 37.78
            ? "#8db89c"
            : temperature < 79.44
                ? "#d6ac76"
                : "#cf7861";

    return (
        <div className="temperature-display">
            <svg className="temperature-gauge" viewBox="0 0 280 280">
                <circle
                    className="gauge-track"
                    cx="140"
                    cy="140"
                    r={radius}
                />

                <circle
                    className="gauge-progress"
                    cx="140"
                    cy="140"
                    r={radius}
                    stroke={color}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    transform="rotate(-90 140 140)"
                />
            </svg>

            <div className="temperature-content">
                <h2>{label}</h2>
                <p>{value}°</p>
                <span className="temperature-unit">
                    {unit === "F" ? "Fahrenheit" : "Celsius"}
                </span>
            </div>
        </div>
    );
};

export default TemperatureDisplay;