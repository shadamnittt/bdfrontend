import { API_URL } from "../config";

export async function registerUser(clinic_name, email, password) {
  try {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clinic_name, email, password }),
    });
    return res.ok;
  } catch (err) {
    console.error("Ошибка регистрации:", err);
    return false;
  }
}

export async function loginUser(email, password) {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    localStorage.setItem("token", data.token);
    return true;
  } catch (err) {
    console.error("Ошибка входа:", err);
    return false;
  }
}
