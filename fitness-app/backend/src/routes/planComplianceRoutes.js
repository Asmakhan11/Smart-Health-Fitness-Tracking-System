import express from "express";
import pool from "../db.js";

const router = express.Router();

/* =====================================================
   1️ DAILY PLAN COMPLIANCE CHECK (CALORIES + NOTIFICATIONS)
===================================================== */
router.post("/check/:plan_id/:date", async (req, res) => {
  const { plan_id, date } = req.params;

  try {
    // 🔹 Planned calories for this date
    const plannedRes = await pool.query(
      `SELECT targetcaloriesintake FROM planitem WHERE plan_id=$1 AND targetdate=$2`,
      [plan_id, date]
    );

    if (plannedRes.rows.length === 0) {
      return res.json({ message: "No plan item for this date" });
    }

    const plannedCalories = Number(plannedRes.rows[0].targetcaloriesintake);

    // 🔹 Actual calories consumed
    const actualRes = await pool.query(
      `SELECT COALESCE(SUM(totalcalories),0) AS actual
       FROM dietlog
       WHERE account_id = (
         SELECT g.account_id FROM goal g
         JOIN plan p ON p.goal_id = g.goal_id
         WHERE p.plan_id=$1
       )
       AND logdate = $2`,
      [plan_id, date]
    );

    const actualCalories = Number(actualRes.rows[0].actual);

    // 🔹 Compliance calculation
    const compliancePercent = plannedCalories > 0
      ? Math.min(Math.round((actualCalories / plannedCalories) * 100), 100)
      : 0;

    const status = compliancePercent >= 80 ? "GOOD" : compliancePercent >= 50 ? "AVERAGE" : "POOR";

    // 🔹 Insert or update compliance
    await pool.query(
      `INSERT INTO plancompliance
       (plan_id, date, plannedcaloriesintake, actualcaloriesintake, compliancepercent, status)
       VALUES ($1,$2,$3,$4,$5,$6)
       ON CONFLICT (plan_id, date) DO UPDATE
       SET actualcaloriesintake=$4, compliancepercent=$5, status=$6`,
      [plan_id, date, plannedCalories, actualCalories, compliancePercent, status]
    );

    // 🔹 Get account_id for notifications
    const accRes = await pool.query(
      `SELECT g.account_id FROM goal g
       JOIN plan p ON p.goal_id = g.goal_id
       WHERE p.plan_id=$1`,
      [plan_id]
    );

    const account_id = accRes.rows[0].account_id;

    // Notifications
    if (status === "POOR") {
      const notif = await pool.query(
        `INSERT INTO notification(account_id, notification_type, message, notification_date)
         VALUES ($1,'ALERT','Your daily compliance is low! Stay consistent.',$2)
         RETURNING notification_id`,
        [account_id, date]
      );
      await pool.query(
        `INSERT INTO alertnotification(notification_id, severity)
         VALUES ($1,'HIGH')`,
        [notif.rows[0].notification_id]
      );
    }

    if (status === "GOOD") {
      const notif = await pool.query(
        `INSERT INTO notification(account_id, notification_type, message, notification_date)
         VALUES ($1,'MOTIVATION','Great job! You are following your plan 💪',$2)
         RETURNING notification_id`,
        [account_id, date]
      );
      await pool.query(
        `INSERT INTO motivationnotification(notification_id, mood)
         VALUES ($1,'POSITIVE')`,
        [notif.rows[0].notification_id]
      );
    }

    res.json({ compliancePercent, status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Compliance check failed" });
  }
});

/* =====================================================
   2️ OVERALL PROGRESS (CUMULATIVE CALORIES + ACTIVITY)
===================================================== */
router.get("/overall/:account_id", async (req, res) => {
  const { account_id } = req.params;

  try {
    // 🔹 Get all plans and their target calories
    const planRes = await pool.query(
      `SELECT p.plan_id, p.startdate, p.enddate, pi.targetcaloriesintake
       FROM plan p
       JOIN planitem pi ON pi.plan_id = p.plan_id
       JOIN goal g ON g.goal_id = p.goal_id
       WHERE g.account_id=$1`,
      [account_id]
    );

    let totalPlanned = 0;
    let totalActual = 0;

    for (let plan of planRes.rows) {
      const start = new Date(plan.startdate);
      const end = new Date(plan.enddate);
      const durationDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

      totalPlanned += durationDays * Number(plan.targetcaloriesintake || 1800);

      const actualRes = await pool.query(
        `SELECT COALESCE(SUM(totalcalories),0) AS actual
         FROM dietlog
         WHERE account_id=$1
           AND logdate BETWEEN $2 AND $3`,
        [account_id, plan.startdate, plan.enddate]
      );

      totalActual += Number(actualRes.rows[0].actual);
    }

    const caloriesPercent = totalPlanned > 0
      ? Math.min(Math.round((totalActual / totalPlanned) * 100), 100)
      : 0;

    // 🔹 Optional activity % (can be refined later)
  const activityRes = await pool.query(
  `SELECT COALESCE(ROUND(AVG(
      CASE
        WHEN pi.targetcaloriesburn > 0
        THEN (al.caloriesburned::float / pi.targetcaloriesburn) * 100
        ELSE 0
      END
    )),0) AS activity
   FROM activity_log al
   JOIN plan p ON p.goal_id = (
       SELECT goal_id FROM goal WHERE account_id=$1
   )
   JOIN planitem pi ON pi.plan_id = p.plan_id AND pi.targetdate = al.activitydate
   WHERE al.account_id = $1`,
  [account_id]
);

    const activity = Math.min(Number(activityRes.rows[0]?.activity) || 0, 100);
    const overall = Math.round((caloriesPercent + activity) / 2);

    res.json({ calories: caloriesPercent, activity, progress: overall });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Overall progress failed" });
  }
});

export default router;
