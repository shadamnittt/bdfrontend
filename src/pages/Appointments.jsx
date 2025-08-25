import React, { useState, useEffect } from "react";
import { Pencil, Trash, Plus } from "lucide-react";
import {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../api/appointments";
import { getDoctors } from "../api/doctors";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);  // 👈 список врачей
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [current, setCurrent] = useState(null);
  const [form, setForm] = useState({
    client_id: "",
    date_time: "",
    reason: "",
    comment: "",
    doctor_id: "",   
  });

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();  // 👈 подтягиваем врачей
  }, []);
  

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");
      const data = await getAppointments(token);
      if (Array.isArray(data)) setAppointments(data);
      else throw new Error("Ожидался массив данных");
    } catch (err) {
      console.error(err);
      setError("Ошибка загрузки записей");
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctors = async () => {
    try {
      const token = localStorage.getItem("token");
      const data = await getDoctors(token);
      setDoctors(data);
    } catch (err) {
      console.error("Ошибка загрузки врачей", err);
    }
  };

  const openModal = (appointment = null) => {
    if (appointment) {
      setCurrent(appointment);
      setForm({
        client_id: appointment.client_id,
        date_time: appointment.date_time,
        reason: appointment.reason,
        comment: appointment.comment || "",
        doctor_id: appointment.doctor_id || "",
      });
    } else {
      setCurrent(null);
      setForm({ client_id: "", date_time: "", reason: "", comment: "", doctor_id: "" });
    }
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (current) {
        const updated = await updateAppointment(current.id, form, token);
        setAppointments((prev) => prev.map((appt) => (appt.id === current.id ? updated : appt)));
      } else {
        const created = await createAppointment(form, token);
        setAppointments((prev) => [...prev, created]);
      }
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Ошибка при сохранении записи");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить запись?")) return;
    try {
      const token = localStorage.getItem("token");
      await deleteAppointment(id, token);
      setAppointments((prev) => prev.filter((appt) => appt.id !== id));
    } catch (err) {
      console.error(err);
      alert("Ошибка при удалении записи");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Записи клиентов</h1>
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={() => openModal()}
          style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
        >
          <Plus size={16} /> Новая запись
        </button>
      </div>

      {loading && <p style={{ textAlign: "center" }}>Загрузка...</p>}
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
        {appointments.map((appt) => (
          <div
            key={appt.id}
            style={{
              background: "white",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 0 5px rgba(0,0,0,0.2)",
              width: "250px",
            }}
          >
            <h3>Клиент #{appt.client_id}</h3>
            <p>{new Date(appt.date_time).toLocaleString()}</p>
            <p>{appt.reason}</p>
            {appt.doctor && <p><b>Врач:</b> {appt.doctor.full_name}</p>} {/* 👈 показываем ФИО */}
            {appt.comment && <p style={{ fontSize: "12px", color: "gray" }}>{appt.comment}</p>}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "5px", marginTop: "10px" }}>
              <button onClick={() => openModal(appt)} style={{ color: "blue" }}>
                <Pencil size={16} />
              </button>
              <button onClick={() => handleDelete(appt.id)} style={{ color: "red" }}>
                <Trash size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              width: "300px",
            }}
          >
            <h2>{current ? "Редактировать запись" : "Новая запись"}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="number"
                name="client_id"
                placeholder="ID клиента"
                value={form.client_id}
                onChange={handleChange}
                required
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />

              {/* 👇 выпадающий список врачей */}
              <select
                name="doctor_id"
                value={form.doctor_id}
                onChange={handleChange}
                required
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              >
                <option value="">Выберите врача</option>
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.full_name} ({doc.specialty})
                  </option>
                ))}
              </select>

              <input
                type="datetime-local"
                name="date_time"
                value={form.date_time}
                onChange={handleChange}
                required
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />
              <input
                type="text"
                name="reason"
                placeholder="Причина"
                value={form.reason}
                onChange={handleChange}
                required
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />
              <input
                type="text"
                name="comment"
                placeholder="Комментарий"
                value={form.comment}
                onChange={handleChange}
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button type="submit" style={{ padding: "5px 10px" }}>
                  Сохранить
                </button>
                <button type="button" onClick={closeModal} style={{ padding: "5px 10px" }}>
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


// // import React, { useState, useEffect } from "react";
// // import { Pencil, Trash, Plus } from "lucide-react";
// // import {
// //   getAppointments,
// //   createAppointment,
// //   updateAppointment,
// //   deleteAppointment,
// // } from "../api/appointments";

// // export default function Appointments() {
// //   const [appointments, setAppointments] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [modalOpen, setModalOpen] = useState(false);
// //   const [current, setCurrent] = useState(null);
// //   const [form, setForm] = useState({
// //     client_id: "",
// //     date_time: "",
// //     reason: "",
// //     comment: "",
// //   });

// //   useEffect(() => {
// //     fetchAppointments();
// //   }, []);

// //   const fetchAppointments = async () => {
// //     try {
// //       const data = await getAppointments();
// //       if (Array.isArray(data)) {
// //         setAppointments(data);
// //       } else {
// //         throw new Error("Ожидался массив данных");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       setError("Ошибка загрузки записей");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const openModal = (appointment = null) => {
// //     if (appointment) {
// //       setCurrent(appointment);
// //       setForm({
// //         client_id: appointment.client_id,
// //         date_time: appointment.date_time,
// //         reason: appointment.reason,
// //         comment: appointment.comment || "",
// //       });
// //     } else {
// //       setCurrent(null);
// //       setForm({ client_id: "", date_time: "", reason: "", comment: "" });
// //     }
// //     setModalOpen(true);
// //   };

// //   const closeModal = () => {
// //     setModalOpen(false);
// //   };

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       if (current) {
// //         const updated = await updateAppointment(current.id, form);
// //         setAppointments((prev) =>
// //           prev.map((appt) => (appt.id === current.id ? updated : appt))
// //         );
// //       } else {
// //         const created = await createAppointment(form);
// //         setAppointments((prev) => [...prev, created]);
// //       }
// //       closeModal();
// //     } catch (err) {
// //       console.error(err);
// //       alert("Ошибка при сохранении записи");
// //     }
// //   };

// //   const handleDelete = async (id) => {
// //     if (!window.confirm("Вы уверены, что хотите удалить запись?")) return;
// //     try {
// //       await deleteAppointment(id);
// //       setAppointments((prev) => prev.filter((appt) => appt.id !== id));
// //     } catch (err) {
// //       console.error(err);
// //       alert("Ошибка при удалении записи");
// //     }
// //   };

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
// //         Записи клиентов
// //       </h1>
// //       <div style={{ textAlign: "center", marginBottom: "20px" }}>
// //         <button
// //           onClick={() => openModal()}
// //           style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
// //         >
// //           <Plus size={16} /> Новая запись
// //         </button>
// //       </div>

// //       {loading && <p style={{ textAlign: "center" }}>Загрузка...</p>}
// //       {error && (
// //         <p style={{ color: "red", textAlign: "center" }}>{error}</p>
// //       )}

// //       <div
// //         style={{
// //           display: "flex",
// //           flexWrap: "wrap",
// //           gap: "10px",
// //           justifyContent: "center",
// //         }}
// //       >
// //         {appointments.map((appt) => (
// //           <div
// //             key={appt.id}
// //             style={{
// //               background: "white",
// //               padding: "15px",
// //               borderRadius: "8px",
// //               boxShadow: "0 0 5px rgba(0,0,0,0.2)",
// //               width: "250px",
// //             }}
// //           >
// //             <h3>Клиент #{appt.client_id}</h3>
// //             <p>{new Date(appt.date_time).toLocaleString()}</p>
// //             <p>{appt.reason}</p>
// //             {appt.comment && (
// //               <p style={{ fontSize: "12px", color: "gray" }}>{appt.comment}</p>
// //             )}
// //             <div
// //               style={{
// //                 display: "flex",
// //                 justifyContent: "flex-end",
// //                 gap: "5px",
// //                 marginTop: "10px",
// //               }}
// //             >
// //               <button onClick={() => openModal(appt)} style={{ color: "blue" }}>
// //                 <Pencil size={16} />
// //               </button>
// //               <button
// //                 onClick={() => handleDelete(appt.id)}
// //                 style={{ color: "red" }}
// //               >
// //                 <Trash size={16} />
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {modalOpen && (
// //         <div
// //           style={{
// //             position: "fixed",
// //             top: 0,
// //             left: 0,
// //             right: 0,
// //             bottom: 0,
// //             background: "rgba(0,0,0,0.5)",
// //             display: "flex",
// //             justifyContent: "center",
// //             alignItems: "center",
// //           }}
// //         >
// //           <div
// //             style={{
// //               background: "white",
// //               padding: "20px",
// //               borderRadius: "8px",
// //               width: "300px",
// //             }}
// //           >
// //             <h2>{current ? "Редактировать запись" : "Новая запись"}</h2>
// //             <form onSubmit={handleSubmit}>
// //               <input
// //                 type="number"
// //                 name="client_id"
// //                 placeholder="ID клиента"
// //                 value={form.client_id}
// //                 onChange={handleChange}
// //                 required
// //                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
// //               />
// //               <input
// //                 type="datetime-local"
// //                 name="date_time"
// //                 placeholder="Дата и время"
// //                 value={form.date_time}
// //                 onChange={handleChange}
// //                 required
// //                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
// //               />
// //               <input
// //                 type="text"
// //                 name="reason"
// //                 placeholder="Причина"
// //                 value={form.reason}
// //                 onChange={handleChange}
// //                 required
// //                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
// //               />
// //               <input
// //                 type="text"
// //                 name="comment"
// //                 placeholder="Комментарий"
// //                 value={form.comment}
// //                 onChange={handleChange}
// //                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
// //               />
// //               <div style={{ display: "flex", justifyContent: "space-between" }}>
// //                 <button type="submit" style={{ padding: "5px 10px" }}>
// //                   Сохранить
// //                 </button>
// //                 <button
// //                   type="button"
// //                   onClick={closeModal}
// //                   style={{ padding: "5px 10px" }}
// //                 >
// //                   Отмена
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// import React, { useState, useEffect } from "react";
// import { Pencil, Trash, Plus } from "lucide-react";
// import {
//   getAppointments,
//   createAppointment,
//   updateAppointment,
//   deleteAppointment,
// } from "../api/appointments";

// export default function Appointments() {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [current, setCurrent] = useState(null);
//   const [form, setForm] = useState({
//     client_id: "",
//     date_time: "",
//     reason: "",
//     comment: "",
//     doctor_id: "",   
//   });

//   useEffect(() => {
//     fetchAppointments();
//   }, []);

//   const fetchAppointments = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         setError("Вы не авторизованы");
//         setLoading(false);
//         return;
//       }
//       const data = await getAppointments(token);
//       if (Array.isArray(data)) {
//         setAppointments(data);
//       } else {
//         throw new Error("Ожидался массив данных");
//       }
//     } catch (err) {
//       console.error(err);
//       setError("Ошибка загрузки записей");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const openModal = (appointment = null) => {
//     if (appointment) {
//       setCurrent(appointment);
//       setForm({
//         client_id: appointment.client_id,
//         date_time: appointment.date_time,
//         reason: appointment.reason,
//         comment: appointment.comment || "",
//         doctor_id: appointment.doctor_id || "",
//       });
//     } else {
//       setCurrent(null);
//       setForm({ client_id: "", date_time: "", reason: "", comment: "" });
//     }
//     setModalOpen(true);
//   };

//   const closeModal = () => {
//     setModalOpen(false);
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         alert("Нет токена авторизации!");
//         return;
//       }
//       if (current) {
//         const updated = await updateAppointment(current.id, form, token);
//         setAppointments((prev) =>
//           prev.map((appt) => (appt.id === current.id ? updated : appt))
//         );
//       } else {
//         const created = await createAppointment(form, token);
//         setAppointments((prev) => [...prev, created]);
//       }
//       closeModal();
//     } catch (err) {
//       console.error(err);
//       alert("Ошибка при сохранении записи");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Вы уверены, что хотите удалить запись?")) return;
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         alert("Нет токена авторизации!");
//         return;
//       }
//       await deleteAppointment(id, token);
//       setAppointments((prev) => prev.filter((appt) => appt.id !== id));
//     } catch (err) {
//       console.error(err);
//       alert("Ошибка при удалении записи");
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
//         Записи клиентов
//       </h1>
//       <div style={{ textAlign: "center", marginBottom: "20px" }}>
//         <button
//           onClick={() => openModal()}
//           style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
//         >
//           <Plus size={16} /> Новая запись
//         </button>
//       </div>

//       {loading && <p style={{ textAlign: "center" }}>Загрузка...</p>}
//       {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "10px",
//           justifyContent: "center",
//         }}
//       >
//         {appointments.map((appt) => (
//           <div
//             key={appt.id}
//             style={{
//               background: "white",
//               padding: "15px",
//               borderRadius: "8px",
//               boxShadow: "0 0 5px rgba(0,0,0,0.2)",
//               width: "250px",
//             }}
//           >
//             <h3>Клиент #{appt.client_id}</h3>
//             <p>{new Date(appt.date_time).toLocaleString()}</p>
//             <p>{appt.reason}</p>
//             {appt.comment && (
//               <p style={{ fontSize: "12px", color: "gray" }}>{appt.comment}</p>
//             )}
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "flex-end",
//                 gap: "5px",
//                 marginTop: "10px",
//               }}
//             >
//               <button onClick={() => openModal(appt)} style={{ color: "blue" }}>
//                 <Pencil size={16} />
//               </button>
//               <button
//                 onClick={() => handleDelete(appt.id)}
//                 style={{ color: "red" }}
//               >
//                 <Trash size={16} />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {modalOpen && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             background: "rgba(0,0,0,0.5)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <div
//             style={{
//               background: "white",
//               padding: "20px",
//               borderRadius: "8px",
//               width: "300px",
//             }}
//           >
//             <h2>{current ? "Редактировать запись" : "Новая запись"}</h2>
//             <form onSubmit={handleSubmit}>
//               <input
//                 type="number"
//                 name="client_id"
//                 placeholder="ID клиента"
//                 value={form.client_id}
//                 onChange={handleChange}
//                 required
//                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//               />

//                 <input
//                 type="number"
//                 name="doctor_id"
//                 placeholder="ID врача"
//                 value={form.doctor_id}
//                 onChange={handleChange}
//                 required
//                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//               />

//               <input
//                 type="datetime-local"
//                 name="date_time"
//                 placeholder="Дата и время"
//                 value={form.date_time}
//                 onChange={handleChange}
//                 required
//                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//               />
//               <input
//                 type="text"
//                 name="reason"
//                 placeholder="Причина"
//                 value={form.reason}
//                 onChange={handleChange}
//                 required
//                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//               />
//               <input
//                 type="text"
//                 name="comment"
//                 placeholder="Комментарий"
//                 value={form.comment}
//                 onChange={handleChange}
//                 style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
//               />
//               <div style={{ display: "flex", justifyContent: "space-between" }}>
//                 <button type="submit" style={{ padding: "5px 10px" }}>
//                   Сохранить
//                 </button>
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   style={{ padding: "5px 10px" }}
//                 >
//                   Отмена
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

