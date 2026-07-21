// backend/src/db.js
import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: "postgres",               
  host: "localhost",
  database: "health_system", 
  password: "asma",      
  port: 5432,
});
export default pool;