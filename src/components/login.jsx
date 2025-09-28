// src/components/Login.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { authService } from "../services/authService";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    userId: "",
    password: "",
    otp: "",
  });
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();

    if (!formData.userId || !formData.password) {
      setError("Please enter both User ID and Password");
      return;
    }

    try {
      await authService.sendOTP(formData.userId);
      setOtpSent(true);
      setStep(2);
    } catch (error) {
      setError("Failed to send OTP. Please try again.");
    }
  };

  const handleOTPSubmit = async (e) => {
    e.preventDefault();

    if (!formData.otp) {
      setError("Please enter OTP");
      return;
    }

    const result = await login(
      formData.userId,
      formData.password,
      formData.otp
    );

    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>ग्रामीण बैंक</h1>
          <p>Rural Digital Banking</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {step === 1 ? (
          <form onSubmit={handleCredentialsSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="userId">User ID</label>
              <input
                type="text"
                id="userId"
                name="userId"
                value={formData.userId}
                onChange={handleInputChange}
                placeholder="Enter your User ID"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>

            <div className="login-links">
              <Link
                to="/forgot-password"
                state={{ type: "userId" }}
                className="link-btn"
              >
                Forgot User ID?
              </Link>
              <Link
                to="/forgot-password"
                state={{ type: "password" }}
                className="link-btn"
              >
                Forgot Password?
              </Link>
            </div>
          </form>
        ) : (
          <form onSubmit={handleOTPSubmit} className="login-form">
            <div className="otp-info">
              <p>OTP sent to your registered mobile number</p>
            </div>

            <div className="input-group">
              <label htmlFor="otp">Enter OTP</label>
              <input
                type="text"
                id="otp"
                name="otp"
                value={formData.otp}
                onChange={handleInputChange}
                placeholder="Enter 6-digit OTP"
                maxLength="6"
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Verifying..." : "Verify & Login"}
            </button>

            <button
              type="button"
              className="back-btn"
              onClick={() => setStep(1)}
            >
              Back to Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
