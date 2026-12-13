const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,          // tu usuario MySQL
  password: process.env.DB_PASSWORD, // tu contraseña
  database: process.env.DB_NAME     // BD EN LARAGON
});

module.exports = db;

