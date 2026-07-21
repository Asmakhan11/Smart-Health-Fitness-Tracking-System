import "./About.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const accountId = localStorage.getItem("account_id");
  const role = localStorage.getItem("role");

  const isLoggedIn = !!accountId;
  const isUser = role === "USER";
  const isCoach = role === "COACH";

  return (
    <>
      <Navbar />

      <div className="about-wrapper">
        {/* Floating background shapes */}
        <div className="floating circle1"></div>
        <div className="floating circle2"></div>
        <div className="floating circle3"></div>

        {/* Hero / Intro */}
        <div className="about-content">
          <h1 className="about-title">
            Smart<span>Health</span>
          </h1>
          <p className="about-subtitle">
            A smarter way to track your health, habits & progress
          </p>

          <div className="about-glass">
            <p>
              SmartHealth is an intelligent health management platform that helps
              users stay consistent with their goals through smart planning,
              progress tracking, and motivational feedback.
            </p>

            <div className="features">
              <div className="feature">Smart Planning</div>
              <div className="feature">Live Progress</div>
              <div className="feature">Auto Notifications</div>
              <div className="feature">Adaptive Adjustments</div>
            </div>
          </div>
        </div>

        {/* Vision / Mission */}
        <div className="about-split reveal">
          <div className="split-card">
            <h3>Our Vision</h3>
            <p>
              To empower everyone to take control of their health through
              intuitive tools and intelligent insights.
            </p>
          </div>
          <div className="split-card">
            <h3>Our Mission</h3>
            <p>
              Provide personalized guidance, track progress efficiently, and
              motivate users to achieve long-term wellness.
            </p>
          </div>
        </div>

        {/* Testimonials / CTA */}
       
          <div className="about-testimonials reveal">
            <h3>What Our Users Say</h3>
            <p>
              "SmartHealth transformed the way I track my fitness. The insights
              are amazing and the reminders keep me motivated!" –{" "}
              <strong>Jane D.</strong>
            </p>
            <p>
              "I love how adaptive the platform is. It adjusts my plan based on my
              progress." – <strong>Mark S.</strong>
            </p>
         {!isLoggedIn && (
            <button
              className="btn-join"
              onClick={() => navigate("/signup")}
            >
              Join SmartHealth
            </button>
          
        )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default About;
