import "./HealthSummary.css";

const HealthSummary = ({ data }) => {
  return (
    <div className="dashboard-card health-summary">
      <h2>Health Reading</h2>
      <div className="health-grid">
        <div className="health-item">
          <span className="label">Current Weight</span>
          <span className="value">{data.weight} kg</span>
        </div>
        <div className="health-item">
          <span className="label">Blood Pressure</span>
          <span className="value">{data.bp}</span>
        </div>
        <div className="health-item">
          <span className="label">Heart Rate</span>
          <span className="value">{data.heartRate} bpm</span>
        </div>
        <div className="health-item">
          <span className="label">Calories Burned (Today)</span>
          <span className="value">{data.calories || "--"}</span>
        </div>
      </div>
    </div>
  );
};

export default HealthSummary;
