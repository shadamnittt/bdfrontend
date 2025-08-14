import React from "react";
import { useNavigate } from "react-router-dom";

export default function SelectionPage() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Выберите раздел</h2>
      <button
        style={{ margin: "10px", padding: "10px 20px" }}
        onClick={() => navigate("/patients")}
      >
        Пациенты
      </button>
      <button
        style={{ margin: "10px", padding: "10px 20px" }}
        onClick={() => navigate("/records")}
      >
        Записи
      </button>
    </div>
  );
}
