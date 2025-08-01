import axios from "axios";

const OLD_URL = "http://localhost:3000/";

export const fetchs = (API_URL) => axios.get(API_URL);

export const created = (API_URL, data) =>
  axios.get(`${OLD_URL}/${API_URL}`, data);

export const updated = (API_URL, id, data) =>
  axios.get(`${OLD_URL}/${API_URL}/${id}`, data);

export const deleted = (API_URL, id) =>
  axios.get(`${OLD_URL}/${API_URL}/${id}`);
