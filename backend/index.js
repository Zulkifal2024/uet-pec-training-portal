
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Pool } = require("pg");

dotenv.config();

const app = express();

app.use(cors({
  origin: true
}));

app.use(express.json());

// PostgreSQL connection
const db = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// Check backend
app.get("/", (req, res) => {
  res.json({
    message: "UET Taxila PEC Training Portal Backend is running!"
  });
});

// Check PostgreSQL connection
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await db.query("SELECT version()");

    res.json({
      success: true,
      message: "PostgreSQL Connected Successfully!",
      database: process.env.DB_NAME,
      version: result.rows[0].version
    });

  } catch (error) {
    console.error("Database Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database Connection Failed",
      error: error.message
    });
  }
});

// Get all UET Taxila departments
app.get("/api/departments", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM departments ORDER BY department_id ASC"
    );

    res.json({
      success: true,
      count: result.rows.length,
      departments: result.rows
    });

  } catch (error) {
    console.error("Departments Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch departments"
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
