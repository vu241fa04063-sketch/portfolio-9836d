const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const projectsRouter = require('./routes/projects');
const dataStore = require('./dataStore');

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/projects', projectsRouter);

// Serve frontend static files when deployed
app.use(express.static(__dirname + '/../frontend'));
app.get('*', (req, res) => {
  res.sendFile(__dirname + '/../frontend/index.html');
});

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGODB_URI || process.env.MONGO_URI || '';

dataStore.init(MONGO)
  .then(() => {
    const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    server.on('error', err => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Set PORT to a free port or stop the process using it.`);
      } else {
        console.error('Server error:', err);
      }
      process.exit(1);
    });
  })
  .catch(err => {
    console.error('DataStore init error:', err && err.message ? err.message : err);
    const server = app.listen(PORT, () => console.log(`Server running on port ${PORT} (fallback)`));
    server.on('error', err => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Set PORT to a free port or stop the process using it.`);
      } else {
        console.error('Server error:', err);
      }
      process.exit(1);
    });
  });
