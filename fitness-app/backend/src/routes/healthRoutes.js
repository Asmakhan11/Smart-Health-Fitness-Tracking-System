import express from "express";
import pool from "../db.js";

const router = express.Router();

// ------------------ SAVE WEIGHT ------------------
router.post("/weight", async (req, res) => {
  const { account_id, weight, date } = req.body;

  if (!account_id || !weight || !date) {
    return res.status(400).json({ error: "account_id, weight and date are required" });
  }

  try {
    // Insert into healthreading
    const health = await pool.query(
      `INSERT INTO healthreading (account_id, readingdate, reading_type)
       VALUES ($1, $2, 'weight_Reading') RETURNING reading_id`,
      [account_id, date]
    );

    const reading_id = health.rows[0].reading_id;

    // Insert weight
    await pool.query(
      `INSERT INTO weight_reading (reading_id, weight, reading_type)
       VALUES ($1, $2, 'weight_Reading')`,
      [reading_id, weight]
    );

    res.json({ message: "Weight saved successfully" });
  } catch (err) {
    console.error("Error saving weight:", err);
    res.status(500).json({ error: "Failed to save weight" });
  }
});

// ------------------ SAVE VITALS ------------------
router.post("/vitals", async (req, res) => {
  const { account_id, systolic, diastolic, heartRate, date } = req.body;

  if (!account_id || !systolic || !diastolic || !heartRate || !date) {
    return res.status(400).json({ error: "All vitals and date are required" });
  }

  try {
    // Insert into healthreading
    const health = await pool.query(
      `INSERT INTO healthreading (account_id, readingdate, reading_type)
       VALUES ($1, $2, 'vital_Reading') RETURNING reading_id`,
      [account_id, date]
    );

    const reading_id = health.rows[0].reading_id;

    // Insert vitals
    await pool.query(
      `INSERT INTO vital_reading (reading_id, systolicbp, diastolicbp, heartrate, reading_type)
       VALUES ($1, $2, $3, $4, 'vital_Reading')`,
      [reading_id, systolic, diastolic, heartRate]
    );

    res.json({ message: "Vitals saved successfully" });
  } catch (err) {
    console.error("Error saving vitals:", err);
    res.status(500).json({ error: "Failed to save vitals" });
  }
});

// ------------------ GET HEALTH SUMMARY ------------------
router.get("/summary/:account_id", async (req, res) => {
  const { account_id } = req.params;

  try {
    // Latest weight
    const weightResult = await pool.query(
      `SELECT w.weight
       FROM weight_reading w
       JOIN healthreading h ON w.reading_id = h.reading_id
       WHERE h.account_id = $1
       ORDER BY h.readingdate DESC, h.reading_id DESC
       LIMIT 1`,
      [account_id]
    );

    // Latest vitals
    const vitalResult = await pool.query(
      `SELECT v.systolicbp, v.diastolicbp, v.heartrate
       FROM vital_reading v
       JOIN healthreading h ON v.reading_id = h.reading_id
       WHERE h.account_id = $1
       ORDER BY h.readingdate DESC, h.reading_id DESC
       LIMIT 1`,
      [account_id]
    );

    // Calories burned today
    const calorieResult = await pool.query(
      `SELECT COALESCE(SUM(caloriesburned),0) AS total
       FROM activity_log
       WHERE account_id = $1 AND activitydate = CURRENT_DATE`,
      [account_id]
    );

    res.json({
      weight: weightResult.rows[0]?.weight || "--",
      bp: vitalResult.rows[0]
        ? `${vitalResult.rows[0].systolicbp} / ${vitalResult.rows[0].diastolicbp}`
        : "--",
      heartRate: vitalResult.rows[0]?.heartrate || "--",
      calories: calorieResult.rows[0].total || 0,
    });
  } catch (err) {
    console.error("Health summary error:", err);
    res.status(500).json({ error: "Failed to fetch health summary" });
  }
});


export default router;
