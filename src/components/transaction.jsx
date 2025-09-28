// src/components/Transaction.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useFraud } from "../contexts/FraudContext";
import { transactionService } from "../services/transactionService";
import "./Transaction.css";

const Transaction = () => {
  const { user } = useAuth();
  const { analyzeTransaction } = useFraud();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    recipientAccount: "",
    amount: "",
    remarks: "",
  });
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fraudAnalysis, setFraudAnalysis] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const validateTransaction = async (e) => {
    e.preventDefault();

    if (!formData.recipientAccount || !formData.amount) {
      setError("Please fill all required fields");
      return;
    }

    const amount = parseFloat(formData.amount);
    if (amount <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    setLoading(true);
    try {
      const analysis = await analyzeTransaction({
        fromAccount: user.accountNumber,
        toAccount: formData.recipientAccount,
        amount: amount,
        timestamp: new Date().toISOString(),
      });

      setFraudAnalysis(analysis);

      if (analysis.riskScore > 80) {
        setError("Transaction flagged as high risk. Please contact bank.");
        return;
      }

      setStep(2);
    } catch (error) {
      setError("Transaction validation failed");
    } finally {
      setLoading(false);
    }
  };

  const confirmTransaction = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await transactionService.processTransaction({
        ...formData,
        fromAccount: user.accountNumber,
        userId: user.userId,
      });

      if (result.success) {
        navigate("/dashboard", {
          state: { message: "Transaction successful!" },
        });
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError("Transaction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-container">
      <header className="transaction-header">
        <button onClick={() => navigate("/dashboard")} className="back-btn">
          ← Back
        </button>
        <h1>Send Money</h1>
      </header>

      {error && <div className="error-message">{error}</div>}

      {fraudAnalysis?.riskScore > 50 && (
        <div
          className={`fraud-warning ${
            fraudAnalysis.riskScore > 70 ? "high-risk" : "medium-risk"
          }`}
        >
          ⚠️{" "}
          {fraudAnalysis.riskScore > 70
            ? "High Risk Transaction"
            : "Unusual Activity Detected"}
        </div>
      )}

      {step === 1 ? (
        <form onSubmit={validateTransaction} className="transaction-form">
          <div className="input-group">
            <label htmlFor="recipientAccount">Recipient Account Number</label>
            <input
              type="text"
              id="recipientAccount"
              name="recipientAccount"
              value={formData.recipientAccount}
              onChange={handleInputChange}
              placeholder="Enter account number"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="amount">Amount (₹)</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              placeholder="Enter amount"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="remarks">Remarks (Optional)</label>
            <input
              type="text"
              id="remarks"
              name="remarks"
              value={formData.remarks}
              onChange={handleInputChange}
              placeholder="Purpose of transaction"
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Validating..." : "Continue"}
          </button>
        </form>
      ) : (
        <div className="confirmation-section">
          <h3>Confirm Transaction</h3>

          <div className="transaction-details">
            <div className="detail-row">
              <span>From Account:</span>
              <span>{user?.accountNumber}</span>
            </div>
            <div className="detail-row">
              <span>To Account:</span>
              <span>{formData.recipientAccount}</span>
            </div>
            <div className="detail-row">
              <span>Amount:</span>
              <span>₹{formData.amount}</span>
            </div>
            <div className="detail-row">
              <span>Remarks:</span>
              <span>{formData.remarks || "N/A"}</span>
            </div>
          </div>

          {fraudAnalysis && (
            <div className="fraud-info">
              <div className="risk-score">
                Risk Score: {fraudAnalysis.riskScore}/100
              </div>
              {fraudAnalysis.reasons.length > 0 && (
                <div className="risk-reasons">
                  {fraudAnalysis.reasons.map((reason, index) => (
                    <div key={index}>• {reason}</div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="confirmation-actions">
            <button onClick={() => setStep(1)} className="cancel-btn">
              Edit
            </button>
            <button
              onClick={confirmTransaction}
              className="confirm-btn"
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm Transfer"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transaction;
