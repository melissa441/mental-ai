import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_BASE_URL = "http://192.168.1.65:8000/api"; // Localhost for testing

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 3000, // 10 seconds timeout
});

// Add token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (data) => api.post("/auth/register/", data),
  login: (data) => api.post("/auth/login/", data),
  getUser: () => api.get("/auth/user/"),
};

// Mood endpoints
export const moodAPI = {
  getMoods: () => api.get("/moods/"),
  createMood: (data) => api.post("/moods/", data),
  updateMood: (id, data) => api.put(`/moods/${id}/`, data),
  deleteMood: (id) => api.delete(`/moods/${id}/`),
};

// Journal endpoints
export const journalAPI = {
  getJournals: () => api.get("/journals/"),
  createJournal: (data) => api.post("/journals/", data),
  updateJournal: (id, data) => api.put(`/journals/${id}/`, data),
  deleteJournal: (id) => api.delete(`/journals/${id}/`),
};

// Chat endpoints
export const chatAPI = {
  sendMessage: (data) => api.post("/chat/", data),
  getChatHistory: () => api.get("/chat/history/"),
};

// Analytics endpoints
export const analyticsAPI = {
  getMoodAnalytics: () => api.get("/analytics/mood/"),
  getJournalAnalytics: () => api.get("/analytics/journal/"),
};

// Tips and motivation endpoints
export const tipsAPI = {
  getTips: () => api.get("/tips/"),
  getMotivation: () => api.get("/motivation/"),
};

export default api;
