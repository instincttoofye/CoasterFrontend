import { useState, useEffect } from "react";
import { getTemperature } from "../services/coasterService";

export const useTemperature = () => {
    const [temperature, setTemperature] = useState(null);
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        let active = true;
        let timeout;

        const poll = async () => {
            try {
                const data = await getTemperature();

                if (active) {
                    setTemperature(data);
                    setConnected(true);
                }
            } catch (error) {
                if (active) {
                    setConnected(false);
                    console.error(error);
                }
            } finally {
                if (active) {
                    timeout = setTimeout(poll, 500);
                }
            }
        };

        poll();

        return () => {
            active = false;
            clearTimeout(timeout);
        };
    }, []);

    return { temperature, connected };
};