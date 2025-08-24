// src/pages/SelectionPage.jsx
import React, { useEffect, useState } from "react";
import { getUserInfo } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function SelectionPage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const info = getUserInfo();
    console.log("🔍 Данные из getUserInfo():", info);
    setUser(info);
  }, []);

  if (!user) return <p>Загрузка...</p>;

  const fullName = user.full_name && user.full_name !== "null" ? user.full_name : "Без имени";

  return (
    <div style={{ padding: "20px" }}>
      <h2>Добро пожаловать, {fullName}</h2>
      <p>Ваша роль: {user.role || "❌ нет роли"}</p>

      {/* 🔹 Логика показа вкладок */}
      {user.role === "doctor" ? (
        <div>
          <h3>📌 Доступно врачу:</h3>
          <button onClick={() => navigate("/appointments")}>Записи</button>
        </div>
      ) : (
        <div>
          <h3>📌 Доступно:</h3>
          <button onClick={() => navigate("/appointments")}>Записи</button>
          <button onClick={() => navigate("/patients")}>Пациенты</button>
        </div>
      )}
    </div>
  );
}
