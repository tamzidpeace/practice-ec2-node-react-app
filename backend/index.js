// backend/index.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
var cors = require('cors');

app.use(cors())

app.get('/api', (req, res) => {
  res.json({ message: 'Hello from backend!' });
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
