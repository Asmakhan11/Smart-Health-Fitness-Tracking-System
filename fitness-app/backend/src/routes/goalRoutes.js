import express from "express";
import pool from "../db.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const {
    account_id,
    goaltypeid,
    goaltitle,
    currentweight,
    targetvalue,
    startdate,
    enddate,
  } = req.body;

  try {
    // ==============================
    // 1️⃣ SAVE GOAL
    // ==============================
    const goalResult = await pool.query(
      `INSERT INTO goal 
       (account_id, goaltypeid, goaltitle, targetvalue, startdate, enddate)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING goal_id`,
      [account_id, goaltypeid, goaltitle, targetvalue, startdate, enddate]
    );

    const goal_id = goalResult.rows[0].goal_id;

    // ==============================
    // 2️⃣ SAVE CURRENT WEIGHT
    // ==============================
    const readingResult = await pool.query(
      `INSERT INTO healthReading (account_id, readingdate, reading_Type)
       VALUES ($1, CURRENT_DATE, 'weight_Reading')
       RETURNING reading_id`,
      [account_id]
    );

    const reading_id = readingResult.rows[0].reading_id;

    await pool.query(
      `INSERT INTO weight_Reading (reading_id, weight, reading_Type)
       VALUES ($1, $2, 'weight_Reading')`,
      [reading_id, currentweight]
    );

    // ==============================
    // 3️⃣ CREATE PLAN
    // ==============================
    const planResult = await pool.query(
      `INSERT INTO plan 
       (goal_id, plantype, startdate, enddate, status, createdby, createdat)
       VALUES ($1,'AUTO_GENERATED',$2,$3,'ACTIVE','SYSTEM',NOW())
       RETURNING plan_id`,
      [goal_id, startdate, enddate]
    );

    const plan_id = planResult.rows[0].plan_id;

    // ==============================
    // 4️⃣ CALCULATE TOTAL DAYS
    // ==============================
    const daysResult = await pool.query(
      `SELECT ($1::date - $2::date) AS diff`,
      [enddate, startdate]
    );

    const totalDays = daysResult.rows[0].diff;

    // ==============================
    // 5️⃣ GENERATE DAILY PLAN ITEMS
    // ==============================
    // for (let i = 0; i <= totalDays; i++) {
    //   const dateResult = await pool.query(
    //     `SELECT $1::date + $2 * INTERVAL '1 day' AS targetdate`,
    //     [startdate, i]
    //   );

    //   const targetDate = dateResult.rows[0].targetdate;

    //   let intake, burn, duration, distance, sets, reps, itemtype, note;

    //   // 🎯 GOAL BASED TARGETS
    //   if (goaltypeid == 1) {
    //     // Weight Loss
    //     intake = 1800;
    //     burn = 450;
    //     duration = 60;
    //     distance = 5;
    //     sets = 3;
    //     reps = 15;
    //     itemtype = "Fat Burn";
    //     note = "Cardio focused workout";
    //   } 
    //   else if (goaltypeid == 2) {
    //     // Muscle Gain
    //     intake = 2600;
    //     burn = 250;
    //     duration = 70;
    //     distance = 2;
    //     sets = 4;
    //     reps = 10;
    //     itemtype = "Strength Training";
    //     note = "Heavy lifting day";
    //   } 
    //   else {
    //     // Weight Gain
    //     intake = 2800;
    //     burn = 200;
    //     duration = 50;
    //     distance = 2;
    //     sets = 3;
    //     reps = 12;
    //     itemtype = "Bulk Workout";
    //     note = "Calorie surplus training";
    //   }

    //   await pool.query(
    //     `INSERT INTO planitem
    //     (plan_id, targetdate, itemtype, targetcaloriesintake, targetcaloriesburn,
    //      targetduration, targetdistance, targetsets, targetreps, note)
    //      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
    //     [plan_id, targetDate, itemtype, intake, burn, duration, distance, sets, reps, note]
    //   );
    // }

    res.json({
  message: "Goal saved successfully",
  goal_id: goal_id   // 👈 IMPORTANT
});


  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error generating plan" });
  }
});

export default router;
