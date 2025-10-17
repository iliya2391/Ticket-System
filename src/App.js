import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    const res = await axios.get("http://localhost:4000/tickets");
    setTickets(res.data);
  };


  const createTicket = async () => {
    if (!form.title.trim()) return alert("Введите заголовок");
    const res = await axios.post("http://localhost:4000/tickets", form);
    console.log("Ticket created:", res.data);
    setTickets([...tickets, res.data]);
    setForm({ title: "", description: "" });
  };

 
  const closeTicket = async (id) => {
    console.log("Closing ticket ID:", id);
    try {
      const res = await axios.put(`http://localhost:4000/tickets/${id}`, {
        status: "closed",
      });
      setTickets(tickets.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error("Close ticket error:", err);
      alert("Ошибка: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🎫 Ticket System</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button onClick={createTicket}>Create Ticket</button>
      </div>

      <h2>All Tickets</h2>
      <ul>
        {tickets.map((t) => (
          <li key={t.id}>
            <b>{t.title}</b> — {t.status}
            {t.status === "open" && (
              <button onClick={() => closeTicket(t.id)}>Close</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
