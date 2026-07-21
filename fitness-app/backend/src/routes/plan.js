import express from "express";
import pool from "../db.js";

const router = express.Router();

// 🔥 Generate Plan After Goal/Health Setup (Only if not exists)
router.post("/generate/:goalid", async (req, res) => {
  const { goalid } = req.params;

  try {
    const goalResult = await pool.query(
      "SELECT * FROM goal WHERE goalid = $1",
      [goalid]
    );

    if (goalResult.rows.length === 0) {
      return res.status(404).json({ error: "Goal not found" });
    }

    const { goaltypeid, durationmonths } = goalResult.rows[0];

    // Check if plan already exists
    const checkPlan = await pool.query(
      "SELECT * FROM plan WHERE goal_id = $1",
      [goalid]
    );

    if (checkPlan.rows.length > 0) {
      return res.json({ message: "Plan already exists" });
    }

    const planResult = await pool.query(
      "INSERT INTO plan (goal_id, createdat) VALUES ($1, CURRENT_DATE) RETURNING plan_id",
      [goalid]
    );

    const plan_id = planResult.rows[0].plan_id;
    const totalDays = durationmonths * 30;

    // for (let i = 0; i < totalDays; i++) {
    //   const targetDate = new Date();
    //   targetDate.setDate(targetDate.getDate() + i);

    //   let intake = 2000;
    //   let burn = 300;
    //   let note = "General fitness";
    //   let reps = 0;
    //   let sets = 0;

    //   if (goaltypeid == 1) {
    //     intake = 1100;
    //     burn = 450;
    //     note = "Fat burning workout";
    //   } else if (goaltypeid == 2) {
    //     intake = 2000;
    //     burn = 250;
    //     reps = 12;
    //     sets = 4;
    //     note = "Strength training day";
    //   } else if (goaltypeid == 3) {
    //     intake = 2400;
    //     burn = 200;
    //     note = "Calorie surplus focus";
    //   }

    //   await pool.query(
    //     `INSERT INTO planitem 
    //     (plan_id, targetdate, itemtype, targetcaloriesintake, targetcaloriesburn, note, targetreps, targetsets)
    //     VALUES ($1, $2, 'daily', $3, $4, $5, $6, $7)`,
    //     [plan_id, targetDate, intake, burn, note, reps, sets]
    //   );
    // }

    res.json({ message: "Plan generated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Plan generation failed" });
  }
});

// 📌 Get current user's plan
router.get("/user/:account_id", async (req, res) => {
  const { account_id } = req.params;

  try {
    const result = await pool.query(`
      SELECT pi.*, g.startdate
      FROM plan p
      JOIN goal g ON p.goal_id = g.goalid
      JOIN planitem pi ON pi.plan_id = p.plan_id
      WHERE g.account_id = $1
      ORDER BY pi.targetdate ASC
    `, [account_id]);

    res.json({
      items: result.rows,
      startdate: result.rows[0]?.startdate || null
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching plan" });
  }
});

export default router;
