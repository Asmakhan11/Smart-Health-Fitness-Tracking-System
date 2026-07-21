import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import "./HealthReading.css";
import { useNavigate } from "react-router-dom";

const ActivityLogPage = () => {
  const navigate = useNavigate();
  const account_id = localStorage.getItem("account_id");

  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");

  // Cardio fields
  const [activityCardioType, setActivityCardioType] = useState("");
  const [distance, setDistance] = useState("");
  const [heartrate, setHeartrate] = useState("");

  // Strength fields
  const [setss, setSetss] = useState("");
  const [reps, setReps] = useState("");
  const [equipment, setEquipment] = useState("");

  const [weight, setWeight] = useState(70);

  // Fetch latest weight
  useEffect(() => {
    const fetchWeight = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/health/latest-weight/${account_id}`
        );
        if (res.data.weight) setWeight(res.data.weight);
      } catch (err) {
        console.error("Failed to fetch weight", err);
      }
    };
    fetchWeight();
  }, [account_id]);

  const saveActivity = async () => {
    if (!type) return alert("Select activity type!");
    if (!duration || duration <= 0)
      return alert("Enter a valid duration!");

    // Extra validations
    if (type === "cardio") {
      if (!activityCardioType)
        return alert("Select cardio activity type!");

      if (heartrate && (heartrate < 40 || heartrate > 220))
        return alert("Heart rate must be between 40 and 220 bpm");

      if (distance < 0)
        return alert("Distance cannot be negative");
    }

    if (type === "strength") {
      if (setss <= 0 || reps <= 0)
        return alert("Sets and reps must be greater than 0");
    }

    let caloriesBurned = 0;

    const METS = {
      walking: 3.5,
      running: 8,
      cycling: 7,
      swimming: 6,
      gym: 5,
    };

    if (type === "cardio") {
      const met = METS[activityCardioType] || 5;
      caloriesBurned = Math.round(
        0.0175 * met * weight * parseInt(duration)
      );
    } else if (type === "strength") {
      const met = METS["gym"];
      caloriesBurned = Math.round(
        0.0175 * met * weight * parseInt(duration)
      );
    }

    try {
      await axios.post("http://localhost:5000/api/activity/add", {
        account_id,
        activitydate: new Date().toISOString().split("T")[0],
        duration: parseInt(duration),
        caloriesburned: caloriesBurned,

        cardioflag: type === "cardio",
        distance: type === "cardio" ? parseFloat(distance) || 0 : null,
        heartrate: type === "cardio" ? parseInt(heartrate) || 0 : null,

        strengthflag: type === "strength",
        setss: type === "strength" ? parseInt(setss) || 0 : null,
        reps: type === "strength" ? parseInt(reps) || 0 : null,
        equimentused: type === "strength" ? equipment : null,
      });

      alert(`Activity saved! Calories burned: ${caloriesBurned} kcal ✅`);
      navigate("/user-dashboard", { state: { refresh: true } });
    } catch (err) {
      console.error(err);
      alert("Error saving activity");
    }
  };

  return (
    <>
      <Navbar
        hideAuthButtons={true}
        showLogout={true}
        isUser={true}
        showDashboardLink={true}
      />

      <div className="health-container">
        <div className="health-form">
          <h2>Add Activity</h2>

          <label>Activity Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Select</option>
            <option value="cardio">Cardio</option>
            <option value="strength">Strength</option>
          </select>

          <label>Duration (minutes)</label>
          <input
            type="number"
            min="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

          {/* Cardio fields */}
          {type === "cardio" && (
            <>
              <label>Cardio Activity</label>
              <select
                value={activityCardioType}
                onChange={(e) => setActivityCardioType(e.target.value)}
              >
                <option value="">Select</option>
                <option value="walking">Walking</option>
                <option value="running">Running</option>
                <option value="cycling">Cycling</option>
                <option value="swimming">Swimming</option>
              </select>

              <label>Distance (km)</label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
              />

              <label>Heart Rate (bpm)</label>
             <input
  type="number"
  min="40"
  max="220"
  value={heartrate}
  onChange={(e) => setHeartrate(e.target.value)}
/>
            </>
          )}

          {/* Strength fields */}
          {type === "strength" && (
            <>
              <label>Sets</label>
              <input
                type="number"
                min="1"
                max="20"
                value={setss}
                onChange={(e) => setSetss(e.target.value)}
              />

              <label>Reps</label>
              <input
                type="number"
                min="1"
                max="100"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
              />

              <label>Equipment Used</label>
              <input
                type="text"
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
              />
            </>
          )}

          <button type="button" className="btn-save" onClick={saveActivity}>
            Save Activity
          </button>
        </div>
      </div>
    </>
  );
};

export default ActivityLogPage;
