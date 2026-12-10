const BASE_URL = "http://10.0.0.171";

export const getTemperature = async () => {
    const response = await fetch(`${BASE_URL}/coaster/temp`);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return await response.json();
};