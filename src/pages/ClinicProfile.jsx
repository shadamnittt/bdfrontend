// src/pages/ClinicProfile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import AddDoctor from "../components/AddDoctor";

const BASE_URL = "http://localhost:8000";

export default function ClinicProfile() {
  const [clinic, setClinic] = useState(null);
  const [edit, setEdit] = useState(false);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchClinic();
  }, []);

  const fetchClinic = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/clinic/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClinic(res.data);
    } catch (err) {
      console.error("Ошибка загрузки клиники", err);
    }
  };

  const handleChange = (e) => {
    setClinic({ ...clinic, [e.target.name]: e.target.value });
  };

  const saveClinic = async () => {
    try {
      await axios.put(`${BASE_URL}/clinic/me`, clinic, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEdit(false);
      alert("Данные клиники сохранены!");
    } catch (err) {
      console.error("Ошибка сохранения клиники", err);
      alert("Ошибка при сохранении");
    }
  };

  if (!clinic) return <p style={{ color: "white" }}>Загрузка клиники...</p>;

  return (
    <div style={{ padding: "20px", backgroundColor: "#1a1a1a", minHeight: "100vh" }}>
      <h2 style={{ color: "white" }}>Профиль клиники</h2>

      {/* Форма редактирования профиля */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          value={clinic.name}
          onChange={handleChange}
          disabled={!edit}
          placeholder="Название клиники"
          style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
        />
        <input
          type="text"
          name="address"
          value={clinic.address || ""}
          onChange={handleChange}
          disabled={!edit}
          placeholder="Адрес"
          style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
        />
        <input
          type="text"
          name="phone"
          value={clinic.phone || ""}
          onChange={handleChange}
          disabled={!edit}
          placeholder="Телефон"
          style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
        />
        <div>
          {!edit ? (
            <button onClick={() => setEdit(true)} style={{ marginRight: "10px" }}>
              Редактировать
            </button>
          ) : (
            <>
              <button onClick={saveClinic} style={{ marginRight: "10px" }}>
                Сохранить
              </button>
              <button onClick={() => setEdit(false)}>Отмена</button>
            </>
          )}
        </div>
      </div>

      {/* Кнопка добавления врача */}
      <div style={{ marginTop: "30px" }}>
        <button
          onClick={() => setShowAddDoctor(!showAddDoctor)}
          style={{ padding: "10px" }}
        >
          {showAddDoctor ? "Закрыть форму" : "➕ Добавить врача"}
        </button>

        {showAddDoctor && (
          <div style={{ marginTop: "20px" }}>
            <AddDoctor clinicId={clinic.id} onAdded={fetchClinic} />
          </div>
        )}
      </div>
    </div>
  );
}
