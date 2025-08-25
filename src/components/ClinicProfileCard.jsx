import React, { useEffect, useMemo, useState } from "react";

export default function ClinicProfileCard({ apiBase = "", token, tokenKey = ["access_token", "token"], onLogout }) {
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newName, setNewName] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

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

  async function fetchClinic() {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${apiBase}/clinic/me`, {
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
      setClinic({
        id: data.id,
        name: data.name || "",
        address: data.address || "",
        phone: data.phone || "",
        created_at: data.created_at,
        updated_at: data.updated_at,
        role: data.role || "user", // 👈 роль вернётся с /me или можно подтягивать отдельно
      });
      setNewName(data.name || "");
    } catch (e) {
      setError(e?.message || "Не удалось загрузить клинику");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchClinic();
  }, []);

  async function saveClinic() {
    try {
      setSaving(true);
      setNotice("");
      const res = await fetch(`${apiBase}/clinic/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
        body: JSON.stringify({
          name: newName,
        }),
      });

      if (!res.ok) throw new Error(await res.text() || `Ошибка ${res.status}`);

      const updated = await res.json();
      setClinic(updated);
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

  if (loading) return <p className="text-gray-300">Загрузка клиники…</p>;
  if (error) return <p className="text-red-400">{error}</p>;
  if (!clinic) return null;

  const isSuperadmin = clinic.role?.toLowerCase() === "superadmin";

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="rounded-2xl shadow-lg border border-gray-700 bg-gray-900 p-6 text-white flex flex-col h-full">
        <h2 className="text-xl font-semibold mb-4">Профиль клиники</h2>

        {/* Body */}
        <div className="grid grid-cols-1 gap-4 flex-1">
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-800">
            <div className="text-sm text-gray-400">Название</div>
            {isSuperadmin ? (
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="bg-transparent text-sm font-medium text-right focus:outline-none"
                placeholder="Введите название"
              />
            ) : (
              <div className="text-sm font-medium">{clinic.name}</div>
            )}
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-800">
            <div className="text-sm text-gray-400">ID</div>
            <div className="text-sm font-medium">{clinic.id}</div>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-800">
            <div className="text-sm text-gray-400">Телефон</div>
            <div className="text-sm font-medium">{clinic.phone || "—"}</div>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-800">
            <div className="text-sm text-gray-400">Адрес</div>
            <div className="text-sm font-medium">{clinic.address || "—"}</div>
          </div>
        </div>

        {/* Save only for superadmin */}
        {isSuperadmin && (
          <div className="mt-4">
            <button
              onClick={saveClinic}
              disabled={saving}
              className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50"
            >
              {saving ? "Сохранение…" : "Сохранить изменения"}
            </button>
            {notice && <p className="mt-2 text-center text-sm text-gray-400">{notice}</p>}
          </div>
        )}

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
