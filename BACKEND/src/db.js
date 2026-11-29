
const { Pool } = require("pg");
require("dotenv").config();

// La conexión a PostgreSQL se obtiene desde una variable de entorno.
// No se almacenan credenciales directamente en el código fuente.
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("Falta la variable de entorno DATABASE_URL");
}

const pool = new Pool({ connectionString });

module.exports = { pool };
