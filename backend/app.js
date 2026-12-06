const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8080;
const FRONTEND = path.join(__dirname, '..', 'frontend', 'index.html')
const rooms = new Set(['Collab Room A', 'Collab Room B', 'Meeting Room C', 'Conference Room D', 'Study Room E' ]);
const bookings = [];
app.use(express.json({ limit: '20kb' }));
app.use(express.static(FRONTEND));
app.get('/api/rooms', (_req, res) => res.json({ rooms: [...rooms] }));
app.get('/api/bookings', (_req, res) => res.json({ bookings }));
app.post('/api/bookings', (req, res) => {
  const { name, email, room, date, startTime, endTime } = req.body || {};
  if (![name, email, room, date, startTime, endTime].every(v => typeof v === 'string' && v.trim())) return res.status(400).json({ message: 'Please complete all booking fields.' });
  if (name.trim().length < 2 || name.trim().length > 80 || email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid name and email address.' });
  if (!rooms.has(room)) return res.status(400).json({ message: 'Please select one of the listed rooms.' });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(startTime) || !/^\d{2}:\d{2}$/.test(endTime)) return res.status(400).json({ message: 'Enter a valid date and time.' });
  const start = new Date(`${date}T${startTime}:00`);
  const end = new Date(`${date}T${endTime}:00`);
  const today = new Date(); today.setHours(0,0,0,0);
  if (Number.isNaN(+start) || +start < +today || +end - +start < 30 * 60 * 1000) return res.status(400).json({ message: 'Choose a future date and a time period of at least 30 minutes.' });
  const conflict = bookings.some(b => b.room === room && b.date === date && startTime < b.endTime && endTime > b.startTime);
  if (conflict) return res.status(409).json({ message: 'That room is already booked during this time. Please choose another time or room.' });
  bookings.push({ id: bookings.length + 1, name: name.trim(), email: email.trim(), room, date, startTime, endTime, createdAt: new Date().toISOString() });
  return res.status(201).json({ message: `Confirmed: ${room} on ${date} from ${startTime} to ${endTime}.`, booking: bookings[bookings.length - 1] });
});
app.get('*', (_req, res) => res.sendFile(path.join(FRONTEND, 'index.html')));
app.listen(PORT, () => console.log(`UH Sugar Land Student Center running at http://localhost:${PORT}`));

