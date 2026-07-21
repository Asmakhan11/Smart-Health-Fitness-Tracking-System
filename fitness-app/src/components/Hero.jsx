import "./Hero.css";
import img1 from "../assets/images/orbit3.webp";
import img2 from "../assets/images/orbit2.avif";
import img3 from "../assets/images/orbit5.webp";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  // 🔐 Login check
  const isLoggedIn = !!localStorage.getItem("account_id");

  return (
    <section className="hero-section">

      {/* LEFT – Image Stack */}
      <div className="hero-visual">
        <div className="image-stack">
          <img src={img2} className="stack-img img-center" alt="Diet" />
          <img src={img3} className="stack-img img-right" alt="Health" />
          <img src={img1} className="stack-img img-left" alt="Workout" />
        </div>
      </div>

      {/* RIGHT – Content */}
      <div className="hero-content">
        <h1>
          Make Your <br />
          <span>Health Count</span>
        </h1>

        <p>
          Track workouts, manage diet, monitor health readings and get
          professional coach support — all in one smart system.
        </p>

        {/*  Buttons only when LOGGED OUT */}
        {!isLoggedIn && (
          <div className="hero-buttons">
            <button
              className="btn-start"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>

            <button
              className="btn-start"
              onClick={() => navigate("/login")}
            >
              Log In
            </button>
          </div>
        )}
      </div>

    </section>
  );
};

export default Hero;
