const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tickets = [
  { id: 1, title: "Demo ticket", description: "Example issue", status: "open" },
];


app.get("/tickets", (req, res) => {
  res.send(tickets);
});


app.post("/tickets", (req, res) => {
  const newTicket = {
    id: Date.now(), 
    title: req.body.title,
    description: req.body.description,
    status: "open",
  };
  tickets.push(newTicket);
  console.log("Ticket created:", newTicket);
  res.send(newTicket);
});

app.put("/tickets/:id", (req, res) => {
  const id = Number(req.params.id);
  console.log("PUT request for ID:", id);

  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) {
    console.log("❌ Ticket not found for ID:", id);
    return res.status(404).send({ error: "Ticket not found" });
  }

  ticket.status = req.body.status || ticket.status;
  console.log("✅ Updated ticket:", ticket);
  res.send(ticket);
});

app.listen(4000, () => console.log("✅ Ticket API running on port 4000"));
