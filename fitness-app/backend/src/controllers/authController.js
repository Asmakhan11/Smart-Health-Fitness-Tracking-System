import pool from "../db.js";
import bcrypt from "bcrypt";

/* ================= SIGNUP ================= */
export const signup = async (req, res) => {
  const {
    full_name,
    email,
    password,
    role,
    age,
    gender,
    height,
    experience_years,
    specialization,
  } = req.body;

  try {
    // Check if email already exists in users or coach
    const userCheck = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    const coachCheck = await pool.query("SELECT * FROM coach WHERE email = $1", [email]);

    if (userCheck.rows.length > 0 || coachCheck.rows.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let account_id;

    /* ===== USER SIGNUP ===== */
    if (role === "USER") {
      const result = await pool.query(
        `INSERT INTO users (full_name, email, password, age, gender,height)
         VALUES ($1, $2, $3, $4, $5,$6)
         RETURNING account_id`,
        [full_name, email, hashedPassword, age, gender,height]
      );

      account_id = result.rows[0].account_id;
    }

    /* ===== COACH SIGNUP ===== */
    else if (role === "COACH") {
      const result = await pool.query(
        `INSERT INTO coach (full_name, email, password, experience_years, specialization)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING account_id`,
        [full_name, email, hashedPassword, experience_years, specialization]
      );

      account_id = result.rows[0].account_id;
    }

    res.status(201).json({ account_id, role });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error during signup" });
  }
};

/* ================= LOGIN ================= */
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // First check USERS table
    const userRes = await pool.query("SELECT * FROM users WHERE email = $1", [email]);

    if (userRes.rows.length > 0) {
      const user = userRes.rows[0];
      const match = await bcrypt.compare(password, user.password);

      if (!match) return res.status(400).json({ message: "Invalid credentials" });

      return res.json({ account_id: user.account_id, role: "USER" });
    }

    // Then check COACH table
    const coachRes = await pool.query("SELECT * FROM coach WHERE email = $1", [email]);

    if (coachRes.rows.length > 0) {
      const coach = coachRes.rows[0];
      const match = await bcrypt.compare(password, coach.password);

      if (!match) return res.status(400).json({ message: "Invalid credentials" });

      return res.json({ account_id: coach.account_id, role: "COACH" });
    }

    res.status(400).json({ message: "Account not found" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error during login" });
  }
};
