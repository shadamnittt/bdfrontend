// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import SelectionPage from "./pages/SelectionPage";
import Dashboard from "./pages/dashboard.jsx";
import Appointments from "./pages/Appointments.jsx";
import ProfileCard from "./components/ProfileCard";

const BASE_URL = "http://localhost:8000";

// Layout с карточкой профиля слева
function LayoutWithProfile({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  // ❌ На / (страница логина) профиль не показываем
  if (location.pathname === "/") {
    return children;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#1a1a1a" }}>
      {/* 🔹 Слева карточка */}
      <div style={{ width: "300px", borderRight: "1px solid #333", padding: "10px" }}>
        <ProfileCard
          apiBase={BASE_URL}
          tokenKey="token"
          onLogout={() => {
            localStorage.clear();
            navigate("/");
          }}
        />
      </div>

      {/* 🔹 Справа контент страницы */}
      <div style={{ flex: 1, padding: "20px" }}>{children}</div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Логин без карточки */}
        <Route path="/" element={<Login />} />

        {/* Все остальные страницы — внутри layout */}
        <Route
          path="/selection"
          element={
            <LayoutWithProfile>
              <SelectionPage />
            </LayoutWithProfile>
          }
        />
        <Route
          path="/patients"
          element={
            <LayoutWithProfile>
              <Dashboard />
            </LayoutWithProfile>
          }
        />
        <Route
          path="/records"
          element={
            <LayoutWithProfile>
              <Appointments />
            </LayoutWithProfile>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
