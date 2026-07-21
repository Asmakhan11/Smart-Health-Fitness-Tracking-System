import "./OverallProgress.css";
import { useEffect, useState } from "react";
import axios from "axios";

const OverallProgress = () => {
  const account_id = localStorage.getItem("account_id");

  const [progress, setProgress] = useState({
    calories: 0,
    activity: 0,
    overall: 0,
  });

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/plan-compliance/overall/${account_id}`)
      .then((res) => {
        setProgress({
          calories: res.data.calories || 0,
          activity: res.data.activity || 0,
          overall: res.data.progress || 0,
        });
      })
      .catch((err) => console.log(err));
  }, [account_id]);

  const ProgressRow = ({ label, value, color }) => (
    <div className="progress-row">
      <div className="progress-label">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );

  return (
    <div className="overall-progress-card">
      <h3>Overall Plan Progress</h3>

      <ProgressRow label="Calories Intake" value={progress.calories} color="#8c22c5" />
      <ProgressRow label="Workout Activity" value={progress.activity} color="#38bdf8" />
      <ProgressRow label="Plan Consistency" value={progress.overall} color="#93268f" />

      <div className="circle-wrapper">
        <div
          className="progress-circle"
          style={{
  background: `conic-gradient(
    #8c22c5 0deg,
    #38bdf8 ${progress.overall * 3.6}deg,
    #eef2f3 0deg
  )`,
}}

        >
          <div className="circle-inner">
            <h2>{progress.overall}%</h2>
            <p>Overall Score</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverallProgress;
