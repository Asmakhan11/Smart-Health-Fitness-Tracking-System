import cron from "node-cron";
import axios from "axios";

cron.schedule("0 23 * * *", async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/plan/active"); // active plans
    const today = new Date().toISOString().split("T")[0];

    for (let plan of res.data) {
      await axios.post(
        `http://localhost:5000/api/plan-compliance/check/${plan.plan_id}/${today}`
      );
    }

    console.log(" Daily plan compliance checked");
  } catch (err) {
    console.log("Cron error:", err.message);
  }
});
