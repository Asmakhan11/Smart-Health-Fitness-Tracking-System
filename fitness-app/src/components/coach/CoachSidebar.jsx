import { Link } from "react-router-dom";
import "../../pages/coach/CoachDashboard.css";

const CoachSidebar = () => {
  return (
    <div className="sidebar">
      <ul>
        <li><Link to="/coach/dashboard">Overview</Link></li>
        <li><Link to="/coach/dashboard#assigned-users">Assigned Users</Link></li>
        <li><Link to="/coach/dashboard#user-progress">User Progress</Link></li>
        <li><Link to="/coach/dashboard#messages">Messages</Link></li>
      </ul>
    </div>
  );
};

export default CoachSidebar;
