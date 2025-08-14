import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages//Login.jsx";
import SelectionPage from "./pages/SelectionPage";
import Dashboard from "./pages/dashboard.jsx";
import Appointments from "./pages/Appointments.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/selection" element={<SelectionPage />} />
        <Route path="/patients" element={<Dashboard />} />
        <Route path="/records" element={<Appointments />} />
      </Routes>
    </Router>
  );
}

export default App;
