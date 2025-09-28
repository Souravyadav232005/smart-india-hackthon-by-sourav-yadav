// src/components/ForgotPassword.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { authService } from "../services/authService";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    mobileNumber: "",
    aadhaarNumber: "",
    newPassword: "",
    confirmPassword: "",
    otp: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [recoveryType] = useState(location.state?.type || "password");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleVerifyIdentity = async (e) => {
    e.preventDefault();

    if (!formData.mobileNumber || !formData.aadhaarNumber) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      await authService.verifyIdentity(
        formData.mobileNumber,
        formData.aadhaarNumber
      );
      setStep(2);
      setSuccess("OTP sent to your mobile number");
    } catch (error) {
      setError("Identity verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      await authService.resetPassword(
        formData.mobileNumber,
        formData.aadhaarNumber,
        formData.newPassword,
        formData.otp
      );
      setSuccess(
        recoveryType === "password"
          ? "Password reset successful"
          : "User ID recovered"
      );
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setError("Reset failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <button onClick={() => navigate("/login")} className="back-btn">
          ← Back to Login
        </button>

        <div className="forgot-header">
          <h1>
            {recoveryType === "password" ? "Reset Password" : "Recover User ID"}
          </h1>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {step === 1 ? (
          <form onSubmit={handleVerifyIdentity} className="forgot-form">
            <div className="input-group">
              <label htmlFor="mobileNumber">Registered Mobile Number</label>
              <input
                type="tel"
                id="mobileNumber"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleInputChange}
                placeholder="Enter your mobile number"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="aadhaarNumber">Aadhaar Number</label>
              <input
                type="text"
                id="aadhaarNumber"
                name="aadhaarNumber"
                value={formData.aadhaarNumber}
                onChange={handleInputChange}
                placeholder="Enter your Aadhaar number"
                required
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Verifying..." : "Verify & Continue"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="forgot-form">
            <div className="input-group">
              <label htmlFor="otp">Enter OTP</label>
              <input
                type="text"
                id="otp"
                name="otp"
                value={formData.otp}
                onChange={handleInputChange}
                placeholder="Enter OTP sent to your mobile"
                required
              />
            </div>

            {recoveryType === "password" && (
              <>
                <div className="input-group">
                  <label htmlFor="newPassword">New Password</label>
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleInputChange}
                    placeholder="Enter new password"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Confirm new password"
                    required
                  />
                </div>
              </>
            )}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading
                ? "Processing..."
                : recoveryType === "password"
                ? "Reset Password"
                : "Recover User ID"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
