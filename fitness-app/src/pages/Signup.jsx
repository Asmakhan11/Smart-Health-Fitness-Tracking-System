import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar"; // ✅ Navbar import
import "./Signup.css";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "USER",
    age: "",
    gender: "",
    height: "",
    experience: "",
    specialization: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.role === "USER" && formData.age < 18) {
      alert("Age must be 18 or older!");
      return;
    }

    try {
      const payload = {
        full_name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      };

      if (formData.role === "USER") {
        payload.age = parseInt(formData.age);
        payload.gender = formData.gender;
        payload.height = parseFloat(formData.height);
      } else if (formData.role === "COACH") {
        payload.experience_years = parseInt(formData.experience);
        payload.specialization = formData.specialization;
      }

      const res = await axios.post("http://localhost:5000/api/auth/signup", payload);
      const { account_id, role } = res.data;

      localStorage.setItem("account_id", account_id);
      localStorage.setItem("role", role);
      localStorage.removeItem("healthSetupDone");

      if (role === "USER") {
        navigate("/health-setup", { replace: true });
      } else if (role === "COACH") {
        navigate("/coach-dashboard", { replace: true });
      }
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <>
      <Navbar minimal={true} />

      <div className="signup-page">
        {/* Animated gradient background */}
        <div className="bg-animated"></div>

        {/* Floating orbs */}
        <div className="floating circle1"></div>
        <div className="floating circle2"></div>
        <div className="floating circle3"></div>

        <div className="signup-card">
          <h2>Create Your Account</h2>
          <p>Sign up to start your smart health journey</p>

          <form className="signup-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

           <div className="password-wrapper">
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    placeholder="Password"
    value={formData.password}
    onChange={handleChange}
    required
    minLength={8}
    maxLength={20}
    pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$"
    title="Password must be 8-20 characters long, include uppercase, lowercase, number and special character"
  />

  <span
    className="toggle-eye"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "🙈" : "👁️"}
  </span>
</div>


            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="USER">User</option>
              <option value="COACH">Coach</option>
            </select>

            {formData.role === "USER" && (
              <div className="role-fields">
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  min={18}
                />
                <input
                  type="number"
                  name="height"
                  placeholder="Height (ft)"
                  value={formData.height}
                  onChange={handleChange}
                  required
                  min={4.0}
                  max={8.0}
                  step={0.1}
                />
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            )}

            {formData.role === "COACH" && (
              <div className="role-fields">
                <input
                  type="number"
                  name="experience"
                  placeholder="Years of Experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="specialization"
                  placeholder="Specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <button className="btn-start" type="submit">
              Sign Up
            </button>
          </form>

          <span className="login-link">
            Already have an account? <Link to="/login">Log in</Link>
          </span>
        </div>
      </div>
    </>
  );
};

export default Signup;
