import api from "./axios.js";

export const loginRequest = async (credentials) => (await api.post("/auth/login", credentials)).data;
export const getMe = async () => (await api.get("/auth/me")).data;
