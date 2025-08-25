import axios from "axios";

const API_URL = "http://127.0.0.1:8000/doctors/";

// Получение списка врачей
export const getDoctors = async (token) => {
  const res = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

// Создание нового врача
export const createDoctor = async (data, token) => {
  const res = await axios.post(API_URL, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
