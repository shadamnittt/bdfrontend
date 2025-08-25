import axios from "axios";

const API_URL = "http://127.0.0.1:8000/appointments/";

// Получение всех записей
export const getAppointments = async (token) => {
  const res = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

// Создание новой записи
export const createAppointment = async (data, token) => {
  const res = await axios.post(API_URL, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

// Обновление записи
export const updateAppointment = async (id, data, token) => {
  const res = await axios.put(`${API_URL}${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

// Удаление записи
export const deleteAppointment = async (id, token) => {
  await axios.delete(`${API_URL}${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
