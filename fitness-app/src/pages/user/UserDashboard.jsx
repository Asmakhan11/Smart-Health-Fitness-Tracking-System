import Navbar from "../../components/Navbar";
import "./UserDashboard.css";
import Goals from "./Goals";
import HealthSummary from "./HealthSummary";
import Notifications from "./Notifications";
import AssignedCoach from "./AssignedCoach";
import ActivityLog from "./ActivityLog";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import OverallProgress from "./OverallProgress";

const UserDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const account_id = localStorage.getItem("account_id");

  const [healthData, setHealthData] = useState({
    weight: "--",
    bp: "--",
    heartRate: "--",
    calories: 0,
  });

  // ✅ Fetch latest health summary
  const fetchHealthSummary = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/health/summary/${account_id}`);
      setHealthData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHealthSummary(); // fetch on mount

    // Check if navigation state says we need refresh
    if (location.state?.refresh) {
      fetchHealthSummary();
      // remove state so it doesn't trigger again
      navigate(location.pathname, { replace: true });
    }
  }, [location.state]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      <Navbar
        hideAuthButtons={true}
        showLogout={true}
        isUser={true}
        showDashboardLink={true}
      />

      <div className="dashboard">
        <h1 className="dashboard-title">User Dashboard</h1>

        <div className="dashboard-grid">
         

          <HealthSummary data={healthData} />
          <ActivityLog />
          <Goals />
          <AssignedCoach />
          <Notifications />
          <OverallProgress />
          
        </div>
      </div>
    </>
  );
};

export default UserDashboard;
