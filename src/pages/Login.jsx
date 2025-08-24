import "../styles/style.css";
import { useState } from "react";
import { BASE_URL } from "../config";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [active, setActive] = useState(false);
  const navigate = useNavigate();

  // --- Регистрация ---
  async function register(e) {
    e.preventDefault();
    const email = document.getElementById("reg_email").value.trim();
    const password = document.getElementById("reg_password").value;
    const role = document.getElementById("reg_role").value;

    const response = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        clinic_name: "Default Clinic",
        role,
      }),
    });

    if (response.ok) {
      alert("✅ Регистрация прошла успешно! Теперь войдите.");
      setActive(false);
    } else {
      const result = await response.json();
      alert(result.detail || "Ошибка регистрации");
    }
  }

  // --- Логин ---
  async function login(e) {
    e.preventDefault();
    const email = document.getElementById("login_email").value.trim();
    const password = document.getElementById("login_password").value;
    const pin = document.getElementById("login_pin").value;

    const params = new URLSearchParams();
    params.append("username", email);
    params.append("password", password);
    params.append("scope", pin); // 🔑 пинкод отправляем сюда

    const response = await fetch(`${BASE_URL}/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    if (response.ok) {
      const result = await response.json();
      localStorage.setItem("token", result.access_token);
      localStorage.setItem("role", result.role);
      localStorage.setItem("email", result.email);
      localStorage.setItem("full_name", result.full_name);
      alert("✅ Вход выполнен успешно!");
      navigate("/selection");
    } else {
      const result = await response.json();
      alert(result.detail || "Ошибка входа");
    }
  }

  return (
    <div className={`wrapper ${active ? "active" : ""}`}>
      {/* Форма входа */}
      <div className="form-wrapper sign-in">
        <form onSubmit={login}>
          <h2>Вход</h2>
          <div className="input-group">
            <input type="email" id="login_email" required />
            <label htmlFor="login_email">Email</label>
          </div>
          <div className="input-group">
            <input type="password" id="login_password" required />
            <label htmlFor="login_password">Пароль</label>
          </div>
          <div className="input-group">
            <input type="text" id="login_pin" required />
            <label htmlFor="login_pin">Пинкод</label>
          </div>
          <button type="submit">Войти</button>
          <div className="signUp-link">
            <p>
              Нет аккаунта?{" "}
              <a href="#" onClick={() => setActive(true)}>
                Зарегистрироваться
              </a>
            </p>
          </div>
        </form>
      </div>

      {/* Форма регистрации */}
      <div className="form-wrapper sign-up">
        <form onSubmit={register}>
          <h2>Регистрация</h2>
          <div className="input-group">
            <input type="email" id="reg_email" required />
            <label htmlFor="reg_email">Email</label>
          </div>
          <div className="input-group">
            <input type="password" id="reg_password" required />
            <label htmlFor="reg_password">Пароль</label>
          </div>
          <div className="input-group">
            <label htmlFor="reg_role">Роль</label>
            <select id="reg_role" required>
              <option value="registrar">Регистратор</option>
              <option value="doctor">Врач</option>
              <option value="admin">Администратор</option>
            </select>
          </div>
          <button type="submit">Зарегистрироваться</button>
          <div className="signUp-link">
            <p>
              Есть аккаунт?{" "}
              <a href="#" onClick={() => setActive(false)}>
                Войти
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
