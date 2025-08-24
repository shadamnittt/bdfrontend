// src/api/auth.js
import { BASE_URL } from "../config";

// 🔹 Регистрация
export async function registerUser(clinic_name, email, password, full_name, role = "registrar") {
  try {
    const res = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clinic_name, email, password, full_name, role }),
    });
    return res.ok;
  } catch (err) {
    console.error("Ошибка регистрации:", err);
    return false;
  }
}

// 🔹 Логин
export async function loginUser(email, password) {
  try {
    console.log("🔹 Отправляем запрос на логин...");

    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    const res = await fetch(`${BASE_URL}/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData,
    });

    if (!res.ok) {
      console.error("❌ Ошибка логина:", res.status);
      return false;
    }

    const data = await res.json();
    console.log("✅ Распарсили JSON:", data);

    // 🟢 Приводим null → нормальные значения
    const safeRole = data.role && data.role !== "null" ? data.role : "";
    const safeEmail = data.email && data.email !== "null" ? data.email : "";
    const safeFullName =
      data.full_name && data.full_name !== "null" ? data.full_name : "Без имени";

    // 🔹 Сохраняем в localStorage
    localStorage.setItem("token", data.access_token || "");
    localStorage.setItem("role", safeRole);
    localStorage.setItem("email", safeEmail);
    localStorage.setItem("full_name", safeFullName);

    console.log("📦 Сохранили в localStorage:", {
      token: data.access_token,
      role: safeRole,
      email: safeEmail,
      full_name: safeFullName,
    });

    return true;
  } catch (err) {
    console.error("❌ Ошибка входа:", err);
    return false;
  }
}

// 🔹 Выход
export function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("email");
  localStorage.removeItem("full_name");
}

// 🔹 Получение роли
export function getUserRole() {
  return localStorage.getItem("role");
}

// 🔹 Получение инфо о пользователе
export function getUserInfo() {
  return {
    email: localStorage.getItem("email"),
    full_name: localStorage.getItem("full_name"),
    role: localStorage.getItem("role"),
  };
}

// 🔹 Получение токена
export function getToken() {
  return localStorage.getItem("token");
}
