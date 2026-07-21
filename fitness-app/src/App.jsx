import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import UserDashboard from "./pages/user/UserDashboard";
import CoachDashboard from "./pages/coach/CoachDashboard";
import HealthSetup from "./pages/user/HealthSetup";
import MyPlan from "./pages/user/MyPlan";
import HealthReading from "./pages/user/HealthReading";
import ActivityLogPage from "./pages/user/ActivityLogPage";
import DietLog from "./pages/user/DietLog";
import About from "./pages/About";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/health-setup" element={<HealthSetup />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/coach-dashboard" element={<CoachDashboard />} />
        <Route path="/my-plan" element={<MyPlan />} />
        <Route path="/health-reading" element={<HealthReading />} />
        <Route path="/activity-log" element={<ActivityLogPage />} />
        <Route path="/diet-log" element={<DietLog />} />
        <Route path="/about" element={<About />} />
      

      </Routes>
    </BrowserRouter>
  );
}

export default App;
