// One file per backend feature, same name as the server's thing.routes.js.
import api from "./axios.js";

export const getAllThings = async () => (await api.get("/thing")).data;
export const createThing = async (data) => (await api.post("/thing", data)).data;
export const updateThing = async (id, data) => (await api.patch(`/thing/${id}`, data)).data;
export const deleteThing = async (id) => (await api.delete(`/thing/${id}`)).data;
