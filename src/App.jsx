import { getTemperature } from "./services/coasterService";

const App = () => {
    const testConnection = async () => {
        try {
            const data = await getTemperature();
            console.log(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h1>Smart Coaster</h1>
            <button onClick={testConnection}>
                Test Connection
            </button>
        </div>
    );
};

export default App;