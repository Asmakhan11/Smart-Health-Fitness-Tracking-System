import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import goalRoutes from "./routes/goalRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
import planRoutes from "./routes/planRoutes.js";  
import healthRoutes from "./routes/healthRoutes.js";
import dietRoutes from "./routes/dietRoutes.js";
import planComplianceRoutes from "./routes/planComplianceRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import "./cron/dailyComplance.js";




const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/activity", activityRoutes);
app.use("/api/plan", planRoutes); 
app.use("/api/health", healthRoutes);
app.use("/api/diet", dietRoutes);
app.use("/api/plan-compliance", planComplianceRoutes);
app.use("/api/notifications", notificationRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
