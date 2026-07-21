import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./HealthReading.css";

const HealthReading = () => {
  const navigate = useNavigate();
  const account_id = localStorage.getItem("account_id");

  const [readingType, setReadingType] = useState("");
  const [weight, setWeight] = useState("");
  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");
  const [heartRate, setHeartRate] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const saveData = async () => {
    if (!readingType) return alert("Select a reading type!");

    // ✅ Weight validations
    if (readingType === "weight_Reading") {
      if (!weight) return alert("Enter weight!");
      if (weight < 30 || weight > 300)
        return alert("Weight must be between 30 and 300 kg");
    }

    // ✅ Vital validations
    if (readingType === "vital_Reading") {
      if (!systolic || !diastolic || !heartRate)
        return alert("Enter all vitals!");

      if (systolic < 70 || systolic > 250)
        return alert("Systolic BP must be between 70 and 250");

      if (diastolic < 40 || diastolic > 150)
        return alert("Diastolic BP must be between 40 and 150");

      if (heartRate < 40 || heartRate > 220)
        return alert("Heart rate must be between 40 and 220 bpm");
    }

    try {
      if (readingType === "weight_Reading") {
        await axios.post("http://localhost:5000/api/health/weight", {
          account_id,
          weight: parseFloat(weight),
          date: today,
        });
      } else {
        await axios.post("http://localhost:5000/api/health/vitals", {
          account_id,
          systolic: parseInt(systolic),
          diastolic: parseInt(diastolic),
          heartRate: parseInt(heartRate),
          date: today,
        });
      }

      alert("Health data saved ✅");
      navigate("/user-dashboard", { state: { refresh: true } });
    } catch (err) {
      console.error(err);
      alert("Error saving data");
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
          <h2>Health Reading</h2>

          <label>Select Reading Type</label>
          <select
            value={readingType}
            onChange={(e) => setReadingType(e.target.value)}
          >
            <option value="">--Select--</option>
            <option value="weight_Reading">Weight Reading</option>
            <option value="vital_Reading">Vital Reading</option>
          </select>

          {readingType === "weight_Reading" && (
            <>
              <label>Weight (kg)</label>
              <input
                type="number"
                min="30"
                max="300"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </>
          )}

          {readingType === "vital_Reading" && (
            <>
              <label>Systolic BP</label>
              <input
                type="number"
                min="70"
                max="250"
                value={systolic}
                onChange={(e) => setSystolic(e.target.value)}
              />

              <label>Diastolic BP</label>
              <input
                type="number"
                min="40"
                max="150"
                value={diastolic}
                onChange={(e) => setDiastolic(e.target.value)}
              />

              <label>Heart Rate (bpm)</label>
              <input
                type="number"
                min="40"
                max="220"
                value={heartRate}
                onChange={(e) => setHeartRate(e.target.value)}
              />
            </>
          )}

          <button className="btn-save" onClick={saveData}>
            Save
          </button>
        </div>
      </div>
    </>
  );
};

export default HealthReading;
