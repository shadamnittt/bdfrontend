import { useEffect, useState } from "react";
import { BASE_URL } from "../config";

export default function SuperAdminDashboard() {
  const [clients, setClients] = useState([]);
  const [admins, setAdmins] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchClients();
    fetchAdmins();
  }, []);

  async function fetchClients() {
    const res = await fetch(`${BASE_URL}/superadmin/clients/all`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setClients(data);
  }

  async function fetchAdmins() {
    const res = await fetch(`${BASE_URL}/users`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setAdmins(data.filter(u => u.role.toLowerCase() === "admin"));
  }

  async function addAdmin() {
    const email = prompt("Email нового админа:");
    const full_name = prompt("ФИО нового админа:");
    if (!email || !full_name) return;

    const res = await fetch(`${BASE_URL}/superadmin/users/admin`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ email, full_name, password: "default123" })
    });

    if (!res.ok) return alert("Ошибка при создании админа");
    fetchAdmins();
  }

  async function deleteAdmin(id) {
    if (!confirm("Удалить этого админа?")) return;
    const res = await fetch(`${BASE_URL}/superadmin/users/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return alert("Ошибка при удалении");
    fetchAdmins();
  }

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h1>SUPERADMIN Dashboard</h1>

      <h2>Админы клиник</h2>
      <button onClick={addAdmin}>Добавить админа</button>
      <table>
        <thead>
          <tr>
            <th>ФИО</th>
            <th>Email</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {admins.map(a => (
            <tr key={a.id}>
              <td>{a.full_name}</td>
              <td>{a.email}</td>
              <td>
                <button onClick={() => deleteAdmin(a.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Все клиенты</h2>
      <table>
        <thead>
          <tr>
            <th>ФИО</th>
            <th>Номер</th>
            <th>Статус</th>
            <th>Комментарий</th>
            <th>Дата</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.id}>
              <td>{c.full_name}</td>
              <td>{c.phone_number}</td>
              <td>{c.status}</td>
              <td>{c.comment}</td>
              <td>{new Date(c.date_created).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
