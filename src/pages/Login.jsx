import "../styles/style.css";
import { useState } from "react";
import { BASE_URL } from "../config";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [active, setActive] = useState(false);
  const navigate = useNavigate();

  async function register(e) {
    e.preventDefault();
    const clinic_name = document.getElementById("reg_clinic_name").value;
    const email = document.getElementById("reg_email").value;
    const password = document.getElementById("reg_password").value;

    const response = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clinic_name, email, password }),
    });

    if (response.ok) {
      alert("Регистрация прошла успешно! Теперь войдите.");
      setActive(false);
    } else {
      const result = await response.json();
      alert(result.detail || "Ошибка регистрации");
    }
  }

  async function login(e) {
    e.preventDefault();
    const email = document.getElementById("login_email").value;
    const password = document.getElementById("login_password").value;

    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    const response = await fetch(`${BASE_URL}/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData,
    });

    if (response.ok) {
      const result = await response.json();
      localStorage.setItem("token", result.access_token);
      navigate("/selection");  // редирект после успешного логина
    } else {
      const result = await response.json();
      alert(result.detail || "Ошибка входа");
    }
  }

  return (
    <div className={`wrapper ${active ? "active" : ""}`}>
      {/* Вход */}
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

      {/* Регистрация */}
      <div className="form-wrapper sign-up">
        <form onSubmit={register}>
          <h2>Регистрация</h2>
          <div className="input-group">
            <input type="text" id="reg_clinic_name" required />
            <label htmlFor="reg_clinic_name">Название клиники</label>
          </div>
          <div className="input-group">
            <input type="email" id="reg_email" required />
            <label htmlFor="reg_email">Email</label>
          </div>
          <div className="input-group">
            <input type="password" id="reg_password" required />
            <label htmlFor="reg_password">Пароль</label>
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
