import express from "express";
import pool from "../db.js";

const router = express.Router();

// 🔔 Get notifications for a user
router.get("/:account_id", async (req, res) => {
  const { account_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT notification_id, notification_type, message, notification_date
       FROM notification
       WHERE account_id = $1
       ORDER BY notification_date DESC, notification_id DESC
       LIMIT 10`,
      [account_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

export default router;
