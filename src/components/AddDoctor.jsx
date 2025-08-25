import { useState } from "react";
import axios from "axios";

export default function AddDoctor({ token }) {
  const [form, setForm] = useState({
    full_name: "",
    specialty: "",
    phone: "",
    email: "",
    clinic_id: "", // надо знать ID клиники
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddDoctor = async (doctorData) => {
  const token = localStorage.getItem("token");
  await createDoctor(doctorData, token);
  fetchDoctors(); // обновляем список после добавления
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/doctors/", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Доктор успешно добавлен!");
    } catch (err) {
      console.error(err);
      alert("Ошибка при добавлении врача");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <input
        name="full_name"
        placeholder="ФИО"
        value={form.full_name}
        onChange={handleChange}
      />
      <input
        name="specialty"
        placeholder="Специальность"
        value={form.specialty}
        onChange={handleChange}
      />
      <input
        name="phone"
        placeholder="Телефон"
        value={form.phone}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="clinic_id"
        placeholder="ID клиники"
        value={form.clinic_id}
        onChange={handleChange}
      />
      <button type="submit">Добавить врача</button>
    </form>
  );
}
