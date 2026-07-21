import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import "./Goals.css";

const Goals = () => {
  const location = useLocation();
  const account_id = localStorage.getItem("account_id");

  const [daily, setDaily] = useState({ consumed: 0, target: 0 });
  const [goalTitle, setGoalTitle] = useState("Loading...");
  const [goalValue, setGoalValue] = useState(null);
  const [logDate, setLogDate] = useState(new Date().toISOString().split("T")[0]);

  // Update logDate if navigated from DietLog
  useEffect(() => {
    if (location.state?.refreshDate) {
      setLogDate(location.state.refreshDate);
    }
  }, [location.state]);

  // Fetch daily progress + goal data
  useEffect(() => {
    if (!logDate) return;

    axios
  .get(`http://localhost:5000/api/diet/summary/${account_id}?date=${logDate}`)
  .then((res) => {
    const consumed = Number(res.data.consumedCalories || 0);
    const title = res.data.goalTitle || "My Goal";
    const value = res.data.goalValue || "—";
    const target = res.data.dailyTarget || 1800; 

    setGoalTitle(title);
    setGoalValue(value);
    setDaily({ consumed, target });
  })
  .catch((err) => console.log(err));

  }, [logDate, location]);

  const remaining = daily.target - daily.consumed;
  const progressPercent = Math.min((daily.consumed / daily.target) * 100, 100);

  return (
    <div className="dashboard-card goals-page">
      <h2>My Goals</h2>

      <div className="goal-item">
        <div className="goal-header">
          <h3>{goalTitle}</h3>
          <span className="goal-status active">Active</span>
        </div>

        {/* Goal info dynamically fetched */}
        <p><strong>Goal Title:</strong> {goalTitle}</p>
        <p><strong>Target Value:</strong> {goalValue}</p>

        {/* Daily Calories */}
        <div className="goal-plan">
          <h4>Daily Calories</h4>
          <p><strong>Target:</strong> {daily.target} kcal</p>
          <p><strong>Consumed:</strong> {daily.consumed} kcal</p>
          <p>
            <strong>Status:</strong>{" "}
            {remaining > 0 ? (
              <span style={{ color: "green" }}>{remaining} kcal remaining 🔥</span>
            ) : (
              <span style={{ color: "red" }}>Over by {Math.abs(remaining)} kcal ⚠️</span>
            )}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="goal-compliance">
          <h4>Progress</h4>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <span className="progress-text">
            {progressPercent.toFixed(0)}% of daily calories consumed
          </span>
        </div>
      </div>
    </div>
  );
};

export default Goals;
