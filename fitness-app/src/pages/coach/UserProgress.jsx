import "./CoachDashboard.css";

const UserProgress = () => {
  const progressData = [
    { name: "Ali", completed: 5, total: 10 },
    { name: "Sara", completed: 8, total: 12 },
  ];

  return (
    <div className="table-container" id="user-progress">
      <h3>User Progress</h3>
      {progressData.map(user => (
        <p key={user.name}>{user.name}: {user.completed}/{user.total} goals completed</p>
      ))}
    </div>
  );
};

export default UserProgress;
