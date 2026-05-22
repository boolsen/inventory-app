const { Pool } = require("pg");

require('dotenv').config();

const DB_PORT = process.env.DB_PORT;
const DB_USER_ROLE = process.env.DB_USER_ROLE;
const DB_HOST = process.env.DB_HOST;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_NAME = process.env.DB_NAME;

// All of the following properties should be read from environment variables
// We're hardcoding them here for simplicity
module.exports = new Pool({
  host: DB_HOST,
  user: DB_USER_ROLE,
  database: DB_NAME,
  password: DB_PASSWORD,
  port: DB_PORT // The default port
});