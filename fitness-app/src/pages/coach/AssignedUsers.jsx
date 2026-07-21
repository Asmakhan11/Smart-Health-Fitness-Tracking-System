import { useState } from "react";
import "./CoachDashboard.css";

const AssignedUsers = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Ali", plan: "Weight Loss" },
    { id: 2, name: "Sara", plan: "Muscle Gain" },
  ]);

  const updatePlan = (id) => {
    const newPlan = prompt("Enter new plan:");
    if (newPlan) {
      setUsers(users.map(u => u.id === id ? { ...u, plan: newPlan } : u));
    }
  };

  return (
    <div className="table-container" id="assigned-users">
      <h3>Assigned Users</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Current Plan</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.plan}</td>
              <td>
                <button className="button-update" onClick={() => updatePlan(user.id)}>
                  Update Plan
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssignedUsers;
