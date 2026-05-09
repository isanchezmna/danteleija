import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const submitContact = (data) =>
  axios.post(`${API}/contact`, data).then((r) => r.data);

export const submitLead = (data) =>
  axios.post(`${API}/lead`, data).then((r) => r.data);
