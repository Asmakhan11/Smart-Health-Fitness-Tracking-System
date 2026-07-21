import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar"; // ✅ import Navbar
import "./Login.css";

const Login = () => {
   const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "USER",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      const { account_id, role } = res.data;

      // Save session
      localStorage.setItem("account_id", account_id);
      localStorage.setItem("role", role);

      // Redirect
      if (role === "COACH") {
        navigate("/coach-dashboard");
      } else {
        navigate("/user-dashboard");
      }

    } catch (err) {
      if (err.response?.status === 404) {
        alert("Account not found. Please sign up first.");
      } else if (err.response?.status === 401) {
        alert("Incorrect password.");
      } else {
        alert("Login failed. Try again.");
      }
    }
  };

  return (
    <>
      <Navbar minimal={true} />

      <div className="login-page">
        {/* Animated gradient background */}
        <div className="bg-animated"></div>

        {/* Floating orbs */}
        <div className="floating circle1"></div>
        <div className="floating circle2"></div>
        <div className="floating circle3"></div>

        {/* Login Card */}
        <div className="login-card">
          <button className="btn-back" onClick={() => navigate("/")}>
            ← Back
          </button>

          <h2>Welcome Back</h2>
          <p>Login to continue your smart health journey</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            {/* <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            /> */}

           <div className="password-wrapper">
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    placeholder="Password"
    value={formData.password}
    onChange={handleChange}
    required
    
  />

  <span
    className="toggle-eye"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "🙈" : "👁️"}
  </span>
</div>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="role-select"
            >
              <option value="USER">User</option>
              <option value="COACH">Coach</option>
            </select>

            <button className="btn-start" type="submit">
              Log In
            </button>
          </form>

          <span className="signup-link">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </span>
        </div>
      </div>
    </>
  );
};

export default Login;
