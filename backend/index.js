const express = require('express');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');
const _ = require('lodash');
require('dotenv').config();

const app = express();
app.use(express.json());

// VULNERABILITY: Hardcoded secret (Secrets Detection)
const JWT_SECRET = "super-secret-key-12345";

// VULNERABILITY: Insecure DB connection configuration
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgres://admin:password123@localhost:5432/aikido_demo"
});

// VULNERABILITY: SQL Injection (SAST)
app.get('/api/products/search', async (req, res) => {
  const { name } = req.query;
  try {
    // Intentional SQL Injection
    const result = await pool.query("SELECT * FROM products WHERE name = '" + name + "'");
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// VULNERABILITY: Prototype Pollution via vulnerable lodash (SCA / Reachability)
app.post('/api/config', (req, res) => {
  const config = {};
  _.merge(config, req.body);
  res.json({ status: "Config updated" });
});

app.listen(3000, () => {
  console.log('Backend running on port 3000');
});
