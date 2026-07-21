import "../../pages/coach/CoachDashboard.css";

const CoachOverview = () => {
  const stats = [
    { title: "Total Users", value: 10 },
    { title: "Active Plans", value: 7 },
    { title: "Pending Messages", value: 3 },
  ];

  return (
    <div className="overview-cards">
      {stats.map((stat, idx) => (
        <div className="card" key={idx}>
          <h3>{stat.title}</h3>
          <p>{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default CoachOverview;
