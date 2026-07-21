import express from "express";
import pool from "../db.js";

const router = express.Router();

// ======================================================
// 🔹 GENERATE PLAN FOR A GOAL (ADVANCED)
// ======================================================
router.post("/generate/:goal_id", async (req, res) => {
  const { goal_id } = req.params;

  try {
    //  Get goal dates
    const goalData = await pool.query(
      `SELECT startdate, enddate FROM goal WHERE goal_id = $1`,
      [goal_id]
    );

    if (goalData.rows.length === 0) {
      return res.status(404).json({ error: "Goal not found" });
    }

    const { startdate, enddate } = goalData.rows[0];

    //  Create plan
    const planResult = await pool.query(
      `INSERT INTO plan (goal_id, plantype, startdate, enddate, status, createdby, createdat)
       VALUES ($1,'AUTO_GENERATED',$2,$3,'ACTIVE','SYSTEM',NOW())
       RETURNING plan_id`,
      [goal_id, startdate, enddate]
    );

    const plan_id = planResult.rows[0].plan_id;

    // 3️ Calculate number of days
    const diffResult = await pool.query(
      `SELECT ($1::date - $2::date) AS diff`,
      [enddate, startdate]
    );

    const totalDays = diffResult.rows[0].diff;

    //  Rotating workouts
    const workoutCycle = ["Cardio", "Strength", "HIIT", "Rest", "Yoga"];

    //  Rotating meals
    const meals = [
      { breakfast: "Oats + Banana + roti", lunch: "Chicken + Rice", dinner: "Soup + Salad+ beef" },
      { breakfast: "Eggs + Toast + Yogurt", lunch: "Fish + Veggies", dinner: "Yogurt + Fruit" },
      { breakfast: "Smoothie + Nuts", lunch: "Chicken Wrap", dinner: "Lentils + Veggies + fish" },
      { breakfast: "Peanut Butter Toast", lunch: "Beef + Rice", dinner: "Grilled Veggies + daal chawal " },
      { breakfast: "Fruit Bowl + Yogurt", lunch: "Turkey Sandwich", dinner: "Steamed Fish" }
    ];

    // 4️ Insert plan items for each day
    for (let i = 0; i <= totalDays; i++) {
      const dateResult = await pool.query(
        `SELECT $1::date + $2 * INTERVAL '1 day' AS targetdate`,
        [startdate, i]
      );

      const targetDate = dateResult.rows[0].targetdate;
      const workout = workoutCycle[i % workoutCycle.length];
      const mealPlan = meals[i % meals.length];

      // Weekly progression
      const weekNumber = Math.floor(i / 7) + 1;

      let burn = 0;
      let durationMin = null;
      let sets = null;
      let reps = null;
      let distance = null;
      let note = "";

      //  Workout logic
      if (workout === "Rest") {
        note = `Rest & Recovery Day | Meals: ${mealPlan.breakfast}, ${mealPlan.lunch}, ${mealPlan.dinner}`;
      } else if (workout === "Yoga") {
        durationMin = 25 + weekNumber * 5;
        burn = 120 + weekNumber * 20;
        note = `Yoga & Flexibility | Meals: ${mealPlan.breakfast}, ${mealPlan.lunch}, ${mealPlan.dinner}`;
      } else if (workout === "Cardio") {
        durationMin = 20 + weekNumber * 5;
        burn = 300 + weekNumber * 40;
        distance = 2 + weekNumber * 0.5;
        note = `Cardio Endurance | Meals: ${mealPlan.breakfast}, ${mealPlan.lunch}, ${mealPlan.dinner}`;
      } else if (workout === "Strength") {
        durationMin = 30 + weekNumber * 5;
        burn = 280 + weekNumber * 30;
        sets = 3 + weekNumber;
        reps = 10 + weekNumber * 2;
        note = `Strength Training | Meals: ${mealPlan.breakfast}, ${mealPlan.lunch}, ${mealPlan.dinner}`;
      } else if (workout === "HIIT") {
        durationMin = 15 + weekNumber * 3;
        burn = 350 + weekNumber * 50;
        distance = 1.5 + weekNumber * 0.4;
        note = `HIIT Fat Burn | Meals: ${mealPlan.breakfast}, ${mealPlan.lunch}, ${mealPlan.dinner}`;
      }

      // Insert plan item (meals column removed)
      await pool.query(
        `INSERT INTO planitem
         (plan_id, targetdate, itemtype, targetcaloriesintake, targetcaloriesburn,
          targetduration, targetdistance, targetsets, targetreps, note)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
        [
          plan_id,
          targetDate,
          workout,
          2000 + weekNumber * 50,
          burn,
          durationMin,
          distance,
          sets,
          reps,
          note
        ]
      );
    }

    res.json({ message: "Advanced smart plan generated " });

  } catch (err) {
    console.error("Plan generation error:", err);
    res.status(500).json({ error: "Plan generation failed" });
  }
});

// ======================================================
// 🔹 GET LATEST PLAN FOR USER
// ======================================================
router.get("/user/:account_id", async (req, res) => {
  const { account_id } = req.params;

  try {
    const planResult = await pool.query(
      `SELECT p.plan_id, p.startdate
       FROM plan p
       JOIN goal g ON p.goal_id = g.goal_id
       WHERE g.account_id = $1
       ORDER BY p.createdat DESC
       LIMIT 1`,
      [account_id]
    );

    if (planResult.rows.length === 0) {
      return res.status(404).json({ message: "No plan found" });
    }

    const { plan_id, startdate } = planResult.rows[0];

    const itemsResult = await pool.query(
      `SELECT *
       FROM planitem
       WHERE plan_id = $1
       ORDER BY targetdate ASC`,
      [plan_id]
    );

    res.json({
      startdate,
      items: itemsResult.rows,
    });

  } catch (err) {
    console.error("Plan fetch error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
