import axios from 'axios';

const API_BASE = "http://localhost:8000";

export const uploadPdf = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await axios.post(`${API_BASE}/upload-pdf`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data; // Expected: { "saved_path": "/tmp/uploads/xxx.pdf" }
    } catch (error) {
        console.error("Error uploading PDF:", error);
        throw error;
    }
};
