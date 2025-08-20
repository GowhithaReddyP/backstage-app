{% if values.database %}
const knex = require('knex');

// Configure database connection
const db = knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || '${{ values.component_id }}',
  },
  pool: { min: 0, max: 7 },
});

// Test the connection
db.raw('SELECT 1')
  .then(() => {
    console.log('Database connection established');
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
  });

module.exports = db;
{% endif %}