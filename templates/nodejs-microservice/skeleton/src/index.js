const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
{% if values.metrics %}
const promClient = require('prom-client');
const collectDefaultMetrics = promClient.collectDefaultMetrics;
// Probe every 5th second.
collectDefaultMetrics({ timeout: 5000 });
{% endif %}

const app = express();
const port = ${{ values.port }};

// Middleware
app.use(helmet()); // Security headers
app.use(morgan('combined')); // Logging
app.use(cors()); // CORS support
app.use(express.json()); // Parse JSON bodies

{% if values.database %}
// Database setup
const db = require('./db');
{% endif %}

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to ${{ values.component_id }} service' });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

{% if values.metrics %}
// Metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', promClient.register.contentType);
  res.end(await promClient.register.metrics());
});
{% endif %}

// API routes
app.use('/api', require('./routes'));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(port, () => {
  console.log(`${{ values.component_id }} service listening at http://localhost:${port}`);
});

module.exports = app; // For testing