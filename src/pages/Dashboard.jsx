import "../styles/dashboard.css";
import { useEffect } from "react";
import { BASE_URL } from "../config";
import { Chart } from "chart.js";

export default function Dashboard() {
  // Загружаем данные клиентов при монтировании
  useEffect(() => {
    fetchClients();
  }, []);

  async function fetchClients() {
    const token = localStorage.getItem("token");
    const name = document.getElementById("searchName").value;
    const status = document.getElementById("filterStatus").value;
    const date = document.getElementById("filterDate").value;

    const params = new URLSearchParams();
    if (name) params.append("full_name", name);       // исправил name -> full_name
    if (status) params.append("status", status);
    if (date) params.append("date_created", date);    // исправил date -> date_created

    const response = await fetch(`${BASE_URL}/clients/?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json();
    const tbody = document.querySelector("#clientsTable tbody");
    tbody.innerHTML = "";

    data.forEach((client) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${client.full_name}</td>         <!-- исправил client.name -> client.full_name -->
        <td>${client.phone_number}</td>      <!-- исправил client.number -> client.phone_number -->
        <td style="color:${client.status}">${client.status}</td>
        <td>${client.comment}</td>
        <td>${new Date(client.date_created).toLocaleDateString()}</td>  <!-- исправил client.date -> client.date_created -->
        <td>
          <button onclick="deleteClient(${client.id})">Удалить</button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    updateChart(data);
  }

  async function addClient() {
    const token = localStorage.getItem("token");
    const client = {
      full_name: document.getElementById("newName").value,
      phone_number: document.getElementById("newNumber").value,
      status: document.getElementById("newStatus").value,
      comment: document.getElementById("newComment").value,
      // date_created не передаём, сервер сам установит
    };

    const response = await fetch(`${BASE_URL}/clients/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(client),
    });

    if (!response.ok) {
      const errData = await response.json();
      console.error("Ошибка при добавлении клиента:", errData);
      alert("Ошибка при добавлении клиента");
      return;
    }

    fetchClients();
  }

  async function deleteClient(id) {
    const token = localStorage.getItem("token");
    await fetch(`${BASE_URL}/clients/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchClients();
  }

  function updateChart(clients) {
    const green = clients.filter((c) => c.status === "green").length;
    const yellow = clients.filter((c) => c.status === "yellow").length;
    const red = clients.filter((c) => c.status === "red").length;

    const ctx = document.getElementById("statusChart").getContext("2d");
    new Chart(ctx, {
      type: "pie",
      data: {
        labels: ["Надёжный", "Под наблюдением", "Ненадёжный"],
        datasets: [
          {
            data: [green, yellow, red],
            backgroundColor: ["green", "yellow", "red"],
          },
        ],
      },
    });
  }

  return (
    <div className="dashboard" style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Дашборд пациентов</h1>

      {/* Фильтры */}
      <div
        className="filters"
        style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}
      >
        <input type="text" id="searchName" placeholder="Поиск по имени" />
        <select id="filterStatus">
          <option value="">Все статусы</option>
          <option value="green">Надёжный</option>
          <option value="yellow">Под наблюдением</option>
          <option value="red">Ненадёжный</option>
        </select>
        <input type="date" id="filterDate" />
        <button onClick={fetchClients}>Применить</button>
      </div>

      {/* Таблица */}
      <table
        id="clientsTable"
        style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}
      >
        <thead>
          <tr>
            <th>ФИО</th>
            <th>Номер</th>
            <th>Статус</th>
            <th>Комментарий</th>
            <th>Дата</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>

      {/* Добавление */}
      <div
        className="form-add"
        style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}
      >
        <input type="text" id="newName" placeholder="ФИО" />
        <input type="text" id="newNumber" placeholder="Номер" />
        <select id="newStatus">
          <option value="green">Надёжный</option>
          <option value="yellow">Под наблюдением</option>
          <option value="red">Ненадёжный</option>
        </select>
        <input type="text" id="newComment" placeholder="Комментарий" />
        <button onClick={addClient}>Добавить</button>
      </div>

      {/* График */}
      <h2>Статистика</h2>
      <canvas id="statusChart"></canvas>
    </div>
  );
}