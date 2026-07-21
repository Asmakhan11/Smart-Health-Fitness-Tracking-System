import Navbar from "../../components/Navbar";
import CoachSidebar from "../../components/coach/CoachSidebar";
import CoachOverview from "../../components/coach/CoachOverview";
import AssignedUsers from "./AssignedUsers";
import UserProgress from "./UserProgress";
import Messages from "./Messages";
import "../../pages/coach/CoachDashboard.css";


const CoachDashboard = () => {
  const handleLogout = () => {
    // Optional: clear coach session
    console.log("Coach logged out");
  };

  return (
    <>
     <Navbar hideAuthButtons={true} showLogout={true} userRole="COACH" />


      <div className="dashboard-container">
        <h1 className="dashboard-title">Coach Dashboard</h1>
        <CoachOverview />
        <AssignedUsers />
      </div>
    </>
  );
};

export default CoachDashboard;
