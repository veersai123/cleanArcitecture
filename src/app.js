// src/app.js

const express = require('express');
const path = require('path');
const orderRoutes = require('./routes/orderRoutes');
const badRoutes = require('./routes/badRoutes');

const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());

// Serve static files from 'public' folder for the frontend visualization
app.use(express.static(path.join(__dirname, '../public')));

// Use Routes
app.use('/api/good', orderRoutes);
app.use('/api/bad', badRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Open the browser to see the Clean Architecture Demo!');
});
