import express from "express";
import pool from "../db.js";

const router = express.Router();

router.post("/add", async (req, res) => {
  const {
    account_id,
    activitydate,
    duration,
    caloriesburned,
    cardioflag,
    distance,
    heartrate,
    strengthflag,
    setss,
    reps,
    equimentused
  } = req.body;

  try {
    await pool.query(
      `INSERT INTO activity_log
       (account_id, activitydate, duration, caloriesburned,
        cardioflag, distance, heartrate,
        strengthflag, setss, reps, equimentused)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        account_id,
        activitydate,
        duration,
        caloriesburned,
        cardioflag,
        distance,
        heartrate,
        strengthflag,
        setss,
        reps,
        equimentused
      ]
    );

    res.json({ message: "Activity saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save activity" });
  }
});

router.get("/all/:account_id", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM activity_log
       WHERE account_id=$1
       ORDER BY activitydate DESC`,
      [req.params.account_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch activities" });
  }
});

export default router;
