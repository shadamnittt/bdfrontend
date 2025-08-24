// AdminDashboard.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../config";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  // Получаем токен из localStorage
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
    };
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/admin/users`, {
        headers: getAuthHeaders(),
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Ошибка при загрузке пользователей:", err);
      alert("Не удалось загрузить список пользователей");
    }
  };

  const updateRole = async (userId, newRole) => {
    try {
      await axios.put(
        `${BASE_URL}/admin/users/${userId}/role?new_role=${newRole}`,
        {},
        { headers: getAuthHeaders() }
      );
      fetchUsers(); // обновляем таблицу
    } catch (err) {
      console.error("Ошибка при обновлении роли:", err);
      alert("Не удалось изменить роль");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Админ-панель: Управление ролями</h1>
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Full Name</th>
            <th className="px-4 py-2">Role</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-t">
              <td className="px-4 py-2">{user.email}</td>
              <td className="px-4 py-2">{user.full_name}</td>
              <td className="px-4 py-2">
                <select
                  value={user.role}
                  onChange={(e) => updateRole(user.id, e.target.value)}
                  className="border p-1 rounded"
                >
                  <option value="admin">Admin</option>
                  <option value="doctor">Doctor</option>
                  <option value="registrar">Registrar</option>
                </select>
              </td>
              <td className="px-4 py-2">
                {/* Можно добавить удаление пользователя */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
