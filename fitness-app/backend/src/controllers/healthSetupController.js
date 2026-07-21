const db = require("../db");
const generatePlanItems = require("../utils/generatePlanItems");

exports.saveHealthSetup = async (req, res) => {
  try {
    const { account_id, goaltypeid, targetvalue, durationMonths } = req.body;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + durationMonths);

    // 1️⃣ GOAL INSERT
    const goalResult = await db.query(
      `INSERT INTO goal 
       (account_id, goaltypeid, goaltitle, targetvalue, startdate, enddate)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [
        account_id,
        goaltypeid,
        "User Fitness Goal",
        targetvalue,
        startDate,
        endDate
      ]
    );

    const goal = goalResult.rows[0];

    // 2️⃣ PLAN INSERT
    const planResult = await db.query(
      `INSERT INTO plan 
       (goal_id, plantype, startdate, enddate, status, createdby, createdat)
       VALUES ($1,$2,$3,$4,'Active','System',NOW())
       RETURNING *`,
      [goal.goal_id, "Auto Generated", startDate, endDate]
    );

    const plan = planResult.rows[0];

    // 3️⃣ PLAN ITEMS GENERATE
    await generatePlanItems(plan.plan_id, goaltypeid, startDate, endDate);

    res.json({
      message: "Plan & daily targets generated successfully",
      plan_id: plan.plan_id
    });

  } catch (err) {
    console.error("Health Setup Error:", err);
    res.status(500).json({ error: "Server error while generating plan" });
  }
};
