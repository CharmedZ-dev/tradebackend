// backend/server.js
const express = require('express');
const bcrypt = require('bcrypt');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// Temporary user storage (replace with DB later)
let users = {}; // { username: { passwordHash, currency, inventory: [] } }

app.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  if (users[username]) return res.status(400).json({ message: 'User exists' });

  const passwordHash = await bcrypt.hash(password, 10);
  users[username] = { passwordHash, currency: 1000, inventory: [] };
  res.json({ success: true });
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users[username];
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

  res.json({ success: true, username, currency: user.currency });
});

app.listen(PORT, () => console.log(`Auth server running on http://localhost:${PORT}`));
