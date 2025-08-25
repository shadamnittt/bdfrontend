// // // src/pages/SelectionPage.jsx
// // import React, { useEffect, useState } from "react";
// // import { getUserInfo } from "../api/auth";
// // import { useNavigate } from "react-router-dom";
// // import ProfileCard from "../components/ProfileCard";


// // export default function SelectionPage() {
// //   const [user, setUser] = useState(null);
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const info = getUserInfo();
// //     console.log("🔍 Данные из getUserInfo():", info);
// //     setUser(info);
// //   }, []);

// //   if (!user) return <p>Загрузка...</p>;

// //   const fullName = user.full_name && user.full_name !== "null" ? user.full_name : "Без имени";

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>Добро пожаловать, {fullName}</h2>
// //       <p>Ваша роль: {user.role || "❌ нет роли"}</p>

// //   {/* 🔹 Карточка профиля */}
// //   <ProfileCard
// //     apiBase={BASE_URL}
// //     tokenKey="token"   // потому что у тебя токен так хранится
// //     onLogout={() => {
// //       localStorage.clear();
// //       navigate("/login");
// //     }}
// //   />
  
// //       {/* 🔹 Логика показа вкладок */}
// //       {user.role === "doctor" ? (
// //         <div>
// //           <h3>📌 Доступно врачу:</h3>
// //           <button onClick={() => navigate("/appointments")}>Записи</button>
// //         </div>
// //       ) : (
// //         <div>
// //           <h3>📌 Доступно:</h3>
// //           <button onClick={() => navigate("/appointments")}>Записи</button>
// //           <button onClick={() => navigate("/patients")}>Пациенты</button>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // src/pages/SelectionPage.jsx
// import React, { useEffect, useState } from "react";
// import { getUserInfo } from "../api/auth";
// import { useNavigate } from "react-router-dom";
// import ProfileCard from "../components/ProfileCard";
// import ClinicProfile from "../pages/ClinicProfile.jsx";

// const BASE_URL = "http://localhost:8000"; // ⚙️ тут твой API

// export default function SelectionPage() {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const info = getUserInfo();
//     console.log("🔍 Данные из getUserInfo():", info);
//     setUser(info);
//   }, []);

//   if (!user) return <p style={{ color: "white" }}>Загрузка...</p>;

//   const fullName =
//     user.full_name && user.full_name !== "null" ? user.full_name : "Без имени";

//   return (
//     <div style={{ padding: "20px", backgroundColor: "#1a1a1a", minHeight: "100vh" }}>
//       <h2 style={{ color: "white" }}>Добро пожаловать, {fullName}</h2>
//       <p style={{ color: "white" }}>Ваша роль: {user.role || "❌ нет роли"}</p>

//       {/* 🔹 Логика показа вкладок */}
//       {user.role === "doctor" ? (
//         <div>
//           <h3 style={{ color: "white" }}>📌 Доступно врачу:</h3>
//           <button onClick={() => navigate("/appointments")}>Записи</button>
//         </div>
//       ) : (
//         <div>
//           <h3 style={{ color: "white" }}>📌 Доступно:</h3>
//           <button onClick={() => navigate("/appointments")}>Записи</button>
//           <button onClick={() => navigate("/patients")}>Пациенты</button>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SelectionPage.jsx
import React, { useEffect, useState } from "react";
import { getUserInfo } from "../api/auth";
import { useNavigate } from "react-router-dom";
import ProfileCard from "../components/ProfileCard";

const BASE_URL = "http://localhost:8000"; // ⚙️ API

export default function SelectionPage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const info = getUserInfo();
    console.log("🔍 Данные из getUserInfo():", info);
    setUser(info);
  }, []);

  if (!user) return <p style={{ color: "white" }}>Загрузка...</p>;

  const fullName =
    user.full_name && user.full_name !== "null" ? user.full_name : "Без имени";

  return (
    <div style={{ padding: "20px", backgroundColor: "#1a1a1a", minHeight: "100vh" }}>
      <h2 style={{ color: "white" }}>Добро пожаловать, {fullName}</h2>
      <p style={{ color: "white" }}>Ваша роль: {user.role || "❌ нет роли"}</p>

      {/* 🔹 Логика показа вкладок */}
      {user.role === "doctor" ? (
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ color: "white" }}>📌 Доступно врачу:</h3>
          <button onClick={() => navigate("/appointments")}>Записи</button>
        </div>
      ) : (
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ color: "white" }}>📌 Доступно:</h3>
          <button onClick={() => navigate("/appointments")} style={{ marginRight: "10px" }}>
            Записи
          </button>
          <button onClick={() => navigate("/patients")} style={{ marginRight: "10px" }}>
            Пациенты
          </button>

          {/* 🔹 Кнопка для перехода в профиль клиники */}
          <button onClick={() => navigate("/clinic-profile")} style={{ marginRight: "10px" }}>
            Профиль клиники
          </button>

          {/* 🔹 Кнопка для перехода на страницу добавления врача */}
          <button onClick={() => navigate("/clinic-profile/add-doctor")}>
            ➕ Добавить врача
          </button>
        </div>
      )}
    </div>
  );
}
