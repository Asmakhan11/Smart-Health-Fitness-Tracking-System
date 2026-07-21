import "./CTASection.css";
import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();

  // 🔐 login check
  const isLoggedIn = !!localStorage.getItem("account_id");

  return (
    <section className="cta-section">
      <div className="cta-content">
        <h2>Join thousands of users improving their fitness!</h2>
        <p>
          Start your journey today with personalized workouts, diet tracking,
          and expert coaching.
        </p>

        {/* show ONLY when logged out */}
        {!isLoggedIn && (
          <button
            className="cta-button"
            onClick={() => navigate("/signup")}
          >
            Start Free Trial
          </button>
        )}
      </div>
    </section>
  );
};

export default CTASection;
