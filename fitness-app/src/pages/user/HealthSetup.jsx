import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../../components/Navbar";
import "./HealthSetup.css";

const HealthSetup = () => {
  const navigate = useNavigate();
  const account_id = localStorage.getItem("account_id");

  const [goalTypes, setGoalTypes] = useState([]);
  const [formData, setFormData] = useState({
    goaltypeid: "",
    goaltitle: "",
    currentweight: "",
    targetvalue: "",
    startdate: "",
    enddate: "",
  });

  // 🔹 Fetch goal types
  useEffect(() => {
    setGoalTypes([
      { goaltypeid: 1, goaltypename: "Weight Loss" },
      { goaltypeid: 2, goaltypename: "Muscle Gain" },
      { goaltypeid: 3, goaltypename: "Weight Gain" },
    ]);

    const fetchGoalTypes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/goals/types");
        if (res.data.length > 0) setGoalTypes(res.data);
      } catch (err) {
        console.log("Backend not available, using default goal types");
      }
    };
    fetchGoalTypes();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Goal achievable check: 0.5 kg/week, 4 kg/month
  const isGoalAchievable = (goalTypeId, currentWeight, targetWeight, startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const weeks = diffDays / 7;
    const months = diffDays / 30;
    if (weeks <= 0) return false;

    let weeklyLimit = 0, monthlyLimit = 0, weightDifference = 0;

    switch (parseInt(goalTypeId)) {
      case 1:
        weeklyLimit = 2; monthlyLimit = 8; weightDifference = currentWeight - targetWeight; break;
      case 2:
        weeklyLimit = 2.5; monthlyLimit = 10; weightDifference = targetWeight - currentWeight; break;
      case 3:
        weeklyLimit = 1.5; monthlyLimit = 6; weightDifference = targetWeight - currentWeight; break;
      default: return false;
    }

    if (weightDifference <= 0) return false;

    const maxByWeeks = weeks * weeklyLimit;
    const maxByMonths = months * monthlyLimit;
    return weightDifference <= Math.min(maxByWeeks, maxByMonths);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const currentW = parseFloat(formData.currentweight);
    const targetW = parseFloat(formData.targetvalue);

    if (!isGoalAchievable(formData.goaltypeid, currentW, targetW, formData.startdate, formData.enddate)) {
      alert(" Goal not achievable. Adjust target or duration.");
      return;
    }

    try {
      const goalRes = await axios.post("http://localhost:5000/api/goals", { ...formData, account_id });

const goal_id = goalRes.data.goal_id;

// 🔥 PLAN GENERATE CALL
await axios.post(`http://localhost:5000/api/plan/generate/${goal_id}`);

localStorage.setItem("goalSetupDone", "true");
navigate("/user-dashboard");

    } catch (err) {
      console.error(err);
      alert("Failed to save goal");
    }
  };

  return (
    <>
      <Navbar hideAuthButtons={true} showLogout={true} />
      <div className="health-setup">
        <h1>Set Your Fitness Goal</h1>
        <form onSubmit={handleSubmit}>
          <select name="goaltypeid" value={formData.goaltypeid} onChange={handleChange} required>
            <option value="">Select Goal Type</option>
            {goalTypes.map(gt => <option key={gt.goaltypeid} value={gt.goaltypeid}>{gt.goaltypename}</option>)}
          </select>
          <input name="goaltitle" placeholder="Goal Title" value={formData.goaltitle} onChange={handleChange} required />
          <input name="currentweight" type="number" placeholder="Current Weight (kg)" value={formData.currentweight} onChange={handleChange} required />
          <input name="targetvalue" type="number" placeholder="Target Weight (kg)" value={formData.targetvalue} onChange={handleChange} required />
          <label>Start Date</label>
          <input name="startdate" type="date" value={formData.startdate} onChange={handleChange} required />
          <label>End Date</label>
          <input name="enddate" type="date" value={formData.enddate} onChange={handleChange} required />
          <button  className="btn-start"  type="submit">Save Goal</button>
        </form>
      </div>
    </>
  );
};

export default HealthSetup;
