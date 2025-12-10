import axios from 'axios';

const API_BASE = "http://localhost:8000";

export const runWorkflow = async (workflowId, pdfPath) => {
    const payload = {
        workflow_id: workflowId,
        inputs: {
            lesson_pdf_path: pdfPath
        }
    };

    try {
        const response = await axios.post(`${API_BASE}/run-workflow`, payload);
        return response.data;
    } catch (error) {
        console.error("Error running workflow:", error);
        throw error;
    }
};
