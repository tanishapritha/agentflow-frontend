import axios from 'axios';

const API_BASE = "http://localhost:8000";

export const fetchWorkflows = async () => {
    try {
        const response = await axios.get(`${API_BASE}/workflows`);
        return response.data;
    } catch (error) {
        console.error("Error fetching workflows:", error);
        throw error;
    }
};
