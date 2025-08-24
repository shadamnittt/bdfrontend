import React, { useEffect, useMemo, useState } from "react";

export default function ProfileCard({ apiBase = "", token, tokenKey = ["access_token", "token"], onLogout }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newName, setNewName] = useState("");
  const [newClinic, setNewClinic] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const roleMap = {
    doctor: "Врач",
    admin: "Админ",
    registrar: "Регистратор",
    superadmin: "Админ",
    user: "Врач",
  };

  const resolvedToken = useMemo(() => {
    if (token) return token;
    const keys = Array.isArray(tokenKey) ? tokenKey : [tokenKey];
    for (const k of keys) {
      const v = localStorage.getItem(k);
      if (v) return v;
    }
    return null;
  }, [token, tokenKey]);

  function authHeaders() {
    const t = resolvedToken;
    return t ? { Authorization: `Bearer ${t}` } : {};
  }

  async function fetchProfile() {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${apiBase}/me`, {
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      if (!res.ok) throw new Error(await res.text() || `Ошибка ${res.status}`);

      const data = await res.json();
      const readableRole = roleMap[data.role?.toLowerCase?.()] || data.role || "";

      setProfile({
        id: data.id,
        email: data.email || "",
        full_name: data.full_name || "",
        clinic_name: data.clinic_name || "",
        role: readableRole,
        rawRole: data.role,
      });
      setNewName(data.full_name || "");
      setNewClinic(data.clinic_name || "");
    } catch (e) {
      setError(e?.message || "Не удалось загрузить профиль");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  async function saveProfile() {
    try {
      setSaving(true);
      setNotice("");
      const res = await fetch(`${apiBase}/me/update_profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
        body: JSON.stringify({
          full_name: newName,
          clinic_name: newClinic,
        }),
      });

      if (!res.ok) throw new Error(await res.text() || `Ошибка ${res.status}`);

      const updated = await res.json();
      setProfile(updated);
      setNotice("Изменения сохранены ✅");
    } catch (e) {
      setNotice("Ошибка при сохранении ❌");
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    try {
      (Array.isArray(tokenKey) ? tokenKey : [tokenKey]).forEach((k) => localStorage.removeItem(k));
    } catch {}
    if (onLogout) onLogout();
    else window.location.assign("/login");
  }

  function initials(name) {
    const n = (name || "").trim();
    if (!n) return "?";
    const parts = n.split(/\s+/);
    return parts.length === 1 ? parts[0][0].toUpperCase() : `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  if (loading) return <p className="text-gray-300">Загрузка профиля…</p>;
  if (error) return <p className="text-red-400">{error}</p>;
  if (!profile) return null;

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="rounded-2xl shadow-lg border border-gray-700 bg-gray-900 p-6 text-white flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-gray-700 flex items-center justify-center text-lg font-semibold">
            {initials(profile.full_name || profile.email)}
          </div>
          <div className="flex-1 min-w-0">
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full bg-gray-800 rounded-lg px-2 py-1 text-lg font-semibold focus:outline-none"
              placeholder="Введите ФИО"
            />
            <div className="text-sm text-gray-400 truncate">{profile.email}</div>
          </div>
        </div>

        {/* Body */}
        <div className="mt-6 grid grid-cols-1 gap-4 flex-1">
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-800">
            <div className="text-sm text-gray-400">Роль</div>
            <div className="text-sm font-medium">{profile.role || "—"}</div>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-800">
            <div className="text-sm text-gray-400">Клиника</div>
            <input
              value={newClinic}
              onChange={(e) => setNewClinic(e.target.value)}
              className="bg-transparent text-sm font-medium text-right focus:outline-none"
              placeholder="Введите название"
            />
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-800">
            <div className="text-sm text-gray-400">ID</div>
            <div className="text-sm font-medium">{profile.id}</div>
          </div>
        </div>

        {/* Save */}
        <div className="mt-4">
          <button
            onClick={saveProfile}
            disabled={saving}
            className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50"
          >
            {saving ? "Сохранение…" : "Сохранить изменения"}
          </button>
          {notice && <p className="mt-2 text-center text-sm text-gray-400">{notice}</p>}
        </div>

        {/* Footer */}
        <div className="mt-8">
          <button
            onClick={handleLogout}
            className="w-full py-3 rounded-2xl border border-red-400 text-red-400 hover:bg-red-500 hover:text-white transition"
          >
            Выйти из аккаунта
          </button>
        </div>
      </div>
    </div>
  );
}
