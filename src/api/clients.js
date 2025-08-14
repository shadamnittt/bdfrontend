import { API_URL } from "../config";

export async function getClients(filters = {}) {
  try {
    const params = new URLSearchParams(filters);
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/clients?${params.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.ok ? res.json() : [];
  } catch (err) {
    console.error("Ошибка загрузки клиентов:", err);
    return [];
  }
}

export async function addClient(client) {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/clients`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(client),
    });
    return res.ok;
  } catch (err) {
    console.error("Ошибка добавления клиента:", err);
    return false;
  }
}
