export default function Table({ clients }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ФИО</th>
          <th>Номер</th>
          <th>Статус</th>
          <th>Комментарий</th>
          <th>Дата</th>
        </tr>
      </thead>
      <tbody>
        {clients.map(c => (
          <tr key={c.id}>
            <td>{c.name}</td>
            <td>{c.number}</td>
            <td>{c.status}</td>
            <td>{c.comment}</td>
            <td>{c.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
