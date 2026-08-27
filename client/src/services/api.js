import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const askQuestion = async (question) => {
  const response = await api.post("/chat", { question });
  return response.data;
};

export const evaluateQuestion = async (question) => {
  const response = await api.post("/evaluation/compare", { question });
  return response.data;
};

export const fetchProfile = async () => {
  const response = await api.get("/profile");
  return response.data;
};

export default api;
