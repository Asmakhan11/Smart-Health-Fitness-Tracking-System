import express from "express";
import pool from "../db.js";

const router = express.Router();

// 🥗 GET ALL MEALS
router.get("/meals", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT meal_id, "mealname", calories FROM meal ORDER BY "mealname"`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch meals" });
  }
});

// 🍽 SAVE DIET LOG
router.post("/add", async (req, res) => {
  const { account_id, logDate, mealType, items } = req.body;
  const client = await pool.connect();

  try {
    const planCheck = await client.query(
      `SELECT p.plan_id
       FROM plan p
       JOIN goal g ON g.goal_id = p.goal_id
       WHERE g.account_id = $1 AND $2 BETWEEN p.startdate AND p.enddate`,
      [account_id, logDate]
    );

    if (planCheck.rows.length === 0) {
      return res
        .status(400)
        .json({ error: "Selected date is outside your active plan!" });
    }

    await client.query("BEGIN");

    const dietRes = await client.query(
      `INSERT INTO DietLog (account_id, logDate, mealType, totalCalories)
       VALUES ($1,$2,$3,0)
       RETURNING diet_id`,
      [account_id, logDate, mealType]
    );

    const diet_id = dietRes.rows[0].diet_id;

    for (let item of items) {
      await client.query(
        `INSERT INTO Diet_meal_Mapping (diet_id, meal_id, quantity)
         VALUES ($1,$2,$3)`,
        [diet_id, item.meal_id, item.quantity]
      );
    }

    const calRes = await client.query(
      `SELECT COALESCE(SUM(m.calories * d.quantity), 0) AS total
       FROM Diet_meal_Mapping d
       JOIN meal m ON m.meal_id = d.meal_id
       WHERE d.diet_id = $1`,
      [diet_id]
    );

    const totalCalories = Number(calRes.rows[0].total);

    await client.query(
      `UPDATE DietLog SET totalCalories = $1 WHERE diet_id = $2`,
      [totalCalories, diet_id]
    );

    await client.query("COMMIT");

    res.json({ message: "Diet log saved", totalCalories });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ error: "Server error" });
  } finally {
    client.release();
  }
});

// 📊 DAILY SUMMARY (🔥 UPDATED ONLY HERE 🔥)
// 📊 DAILY SUMMARY
router.get("/summary/:account_id", async (req, res) => {
  const { account_id } = req.params;
  const { date } = req.query;

  try {
    // ✅ Consumed calories
    const consumedRes = await pool.query(
      `SELECT COALESCE(SUM(m.calories * d.quantity),0) AS consumed
       FROM Diet_meal_Mapping d
       JOIN meal m ON m.meal_id = d.meal_id
       JOIN DietLog l ON l.diet_id = d.diet_id
       WHERE l.account_id = $1 AND l.logDate = $2`,
      [account_id, date]
    );

    // ✅ Goal info (FIXED)
    const goalRes = await pool.query(
      `SELECT g.goaltitle, g.targetvalue
       FROM goal g
       JOIN plan p ON p.goal_id = g.goal_id
       WHERE g.account_id = $1
         AND DATE($2) BETWEEN p.startdate AND p.enddate
       ORDER BY p.plan_id DESC
       LIMIT 1`,
      [account_id, date]
    );

    const consumedCalories = Number(consumedRes.rows[0].consumed);

    // ✅ CORRECT FIELD NAMES
    const goalTitle = goalRes.rows[0]?.goaltitle || "My Goal";
    const goalValue = goalRes.rows[0]?.targetvalue || "—";

    // 🎯 Daily target logic
let dailyTarget = 1800; // default

const normalizedTitle = goalTitle.toLowerCase().trim();

if (normalizedTitle === "weight loss") dailyTarget = 1100;
else if (normalizedTitle === "weight gain") dailyTarget = 2000;
else if (normalizedTitle === "muscle gain") dailyTarget = 2300;

    res.json({
      consumedCalories,
      dailyTarget,
      goalTitle,
      goalValue,
      
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
