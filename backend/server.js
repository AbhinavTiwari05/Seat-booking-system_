const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// TEST API
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// GET SEATS
app.get("/seats", (req, res) => {
  db.query("SELECT * FROM seats", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// BOOK SEAT
app.post("/book-seat", (req, res) => {
  const { user_id, seat_id, date } = req.body;

  const query = `
    INSERT INTO bookings (user_id, seat_id, booking_date, status)
    VALUES (?, ?, ?, 'booked')
  `;

  db.query(query, [user_id, seat_id, date], (err) => {
    if (err) return res.send(err);
    res.send("Seat booked");
  });
});

app.listen(5000, () => console.log("Server running on 5000"));