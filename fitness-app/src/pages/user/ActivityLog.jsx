import { useEffect, useState } from "react";
import axios from "axios";
import "./HealthSummary.css";

const ActivityLog = () => {
  const account_id = localStorage.getItem("account_id");
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/activity/all/${account_id}`)
      .then(res => setActivities(res.data))
      .catch(err => console.error(err));
  }, [account_id]);

  return (
    <div className="dashboard-card health-summary">
      <h2>Activity Log</h2>

      <div className="health-grid">
        <div className="health-item">
          <span className="label">Total Activities</span>
          <span className="value">{activities.length}</span>
        </div>

        <div className="health-item">
          <span className="label">Total Calories</span>
          <span className="value">
            {activities.reduce((sum,a)=>sum+(a.caloriesburned||0),0)} kcal
          </span>
        </div>

        <div className="health-item">
          <span className="label">Cardio</span>
          <span className="value">{activities.filter(a=>a.cardioflag).length}</span>
        </div>

        <div className="health-item">
          <span className="label">Strength</span>
          <span className="value">{activities.filter(a=>a.strengthflag).length}</span>
        </div>
      </div>
    </div>
  );
};

export default ActivityLog;
