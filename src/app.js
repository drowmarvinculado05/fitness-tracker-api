const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Fitness Tracker API V1' }));

app.get('/health', (req, res) =>
  res.json({ status: 'ok', version: process.env.APP_VERSION || 'dev' }));

// add your workout and exercise routes here
module.exports = app;