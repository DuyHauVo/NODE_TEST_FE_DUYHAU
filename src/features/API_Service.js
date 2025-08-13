import axios from "axios";

export const fetchs = (API_URL) => axios.get(API_URL);
export const created = (API_URL, data) => axios.post(API_URL, data);
export const updated = (API_URL, id, data) =>
  axios.put(`${API_URL}/${id}`, data);
export const deleted = (API_URL, id) => axios.delete(`${API_URL}/${id}`);
