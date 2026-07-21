import { useState, useEffect } from "react";
import axios from "axios";
import "./WeightTracker.css";

const WeightTracker = () => {
  const account_id = localStorage.getItem("account_id");

  const [weight, setWeight] = useState("");
  const [history, setHistory] = useState([]);

  // 🔹 Fetch previous weight records
  const fetchHistory = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/health/weight/${account_id}`
      );
      setHistory(res.data);
    } catch (err) {
      console.error("Error fetching weight history", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // 🔹 Save new weight
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/health/weight", {
        account_id,
        weight,
        readingdate: new Date().toISOString().split("T")[0],
      });

      setWeight("");
      fetchHistory(); // refresh after save
    } catch (err) {
      console.error("Error saving weight", err);
    }
  };

  return (
    <div className="dashboard-card weight-tracker">
      <h2>Weight Tracker</h2>

      <form onSubmit={handleSubmit} className="weight-form">
        <input
          type="number"
          step="0.1"
          placeholder="Enter weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          required
        />
        <button type="submit">Save</button>
      </form>

      <div className="weight-history">
        <h3>History</h3>
        {history.length === 0 ? (
          <p>No weight records yet</p>
        ) : (
          history.map((item) => (
            <div key={item.reading_id} className="weight-item">
              <span>{item.readingdate}</span>
              <span>{item.weight} kg</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default WeightTracker;
