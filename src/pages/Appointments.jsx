import React, { useState, useEffect } from "react";
import axios from "axios";
import { Pencil, Trash, Plus } from "lucide-react";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [current, setCurrent] = useState(null); // для редактирования
  const [form, setForm] = useState({
    client_id: "",
    date_time: "",
    reason: "",
    comment: ""
  });

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/appointments");
      if (Array.isArray(res.data)) {
        setAppointments(res.data);
      } else {
        throw new Error("Ожидался массив данных");
      }
    } catch (err) {
      console.error(err);
      setError("Ошибка загрузки записей");
    } finally {
      setLoading(false);
    }
  };

  const openModal = (appointment = null) => {
    if (appointment) {
      setCurrent(appointment);
      setForm({
        client_id: appointment.client_id,
        date_time: appointment.date_time,
        reason: appointment.reason,
        comment: appointment.comment || ""
      });
    } else {
      setCurrent(null);
      setForm({ client_id: "", date_time: "", reason: "", comment: "" });
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (current) {
        // редактирование
        const res = await axios.put(
          `http://127.0.0.1:8000/appointments/${current.id}`,
          form
        );
        setAppointments((prev) =>
          prev.map((appt) => (appt.id === current.id ? res.data : appt))
        );
      } else {
        // создание
        const res = await axios.post("http://127.0.0.1:8000/appointments", form);
        setAppointments((prev) => [...prev, res.data]);
      }
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Ошибка при сохранении записи");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить запись?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/appointments/${id}`);
      setAppointments((prev) => prev.filter((appt) => appt.id !== id));
    } catch (err) {
      console.error(err);
      alert("Ошибка при удалении записи");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Записи клиентов</h1>
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={() => openModal()}
          style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
        >
          <Plus size={16} /> Новая запись
        </button>
      </div>

      {loading && <p style={{ textAlign: "center" }}>Загрузка...</p>}
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center"
        }}
      >
        {appointments.map((appt) => (
          <div
            key={appt.id}
            style={{
              background: "white",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 0 5px rgba(0,0,0,0.2)",
              width: "250px"
            }}
          >
            <h3>Клиент #{appt.client_id}</h3>
            <p>{new Date(appt.date_time).toLocaleString()}</p>
            <p>{appt.reason}</p>
            {appt.comment && <p style={{ fontSize: "12px", color: "gray" }}>{appt.comment}</p>}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "5px", marginTop: "10px" }}>
              <button onClick={() => openModal(appt)} style={{ color: "blue" }}>
                <Pencil size={16} />
              </button>
              <button onClick={() => handleDelete(appt.id)} style={{ color: "red" }}>
                <Trash size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Модальное окно */}
      {modalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "300px" }}>
            <h2>{current ? "Редактировать запись" : "Новая запись"}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="number"
                name="client_id"
                placeholder="ID клиента"
                value={form.client_id}
                onChange={handleChange}
                required
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />
              <input
                type="datetime-local"
                name="date_time"
                placeholder="Дата и время"
                value={form.date_time}
                onChange={handleChange}
                required
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />
              <input
                type="text"
                name="reason"
                placeholder="Причина"
                value={form.reason}
                onChange={handleChange}
                required
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />
              <input
                type="text"
                name="comment"
                placeholder="Комментарий"
                value={form.comment}
                onChange={handleChange}
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button type="submit" style={{ padding: "5px 10px" }}>
                  Сохранить
                </button>
                <button type="button" onClick={closeModal} style={{ padding: "5px 10px" }}>
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
