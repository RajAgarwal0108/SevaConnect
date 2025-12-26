const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); // allow all origins

app.use(express.json());

app.get('/', (req, res) => {
  console.log("Endpoint /api/hello was hit");
  res.json({ message: 'Backend is connected!' });
});

app.get('/api', (req, res) => {
  console.log("Endpoint /api hit");
  res.json({ message: 'Backend is connected at /api!' });
});




module.exports = app;