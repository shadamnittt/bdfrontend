import axios from "axios";

const API_URL = "http://127.0.0.1:8000/appointments";

export const getAppointments = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createAppointment = async (data) => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const updateAppointment = async (id, data) => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteAppointment = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
