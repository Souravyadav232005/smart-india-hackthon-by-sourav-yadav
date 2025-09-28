// src/components/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { authService } from "../services/authService";
import "./Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [balance, setBalance] = useState(0);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    loadUserData();
  }, [user, navigate]);

  const loadUserData = async () => {
    try {
      const userData = await authService.getUserData(user.userId);
      setBalance(userData.balance);
      setRecentTransactions(userData.recentTransactions || []);
    } catch (error) {
      console.error("Failed to load user data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleTransaction = () => {
    navigate("/transaction");
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome, {user?.name}</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <div className="balance-card">
        <h2>Account Balance</h2>
        <div className="balance-amount">₹{balance.toLocaleString()}</div>
        <div className="account-info">
          <span>Account: {user?.accountNumber}</span>
          <span>IFSC: {user?.ifscCode}</span>
        </div>
      </div>

      <div className="quick-actions">
        <button onClick={handleTransaction} className="action-btn primary">
          Send Money
        </button>
        <button className="action-btn secondary">View Statement</button>
        <button className="action-btn secondary">Manage Profile</button>
      </div>

      <div className="recent-transactions">
        <h3>Recent Transactions</h3>
        {recentTransactions.length === 0 ? (
          <p className="no-transactions">No recent transactions</p>
        ) : (
          <div className="transactions-list">
            {recentTransactions.map((transaction, index) => (
              <div key={index} className="transaction-item">
                <div className="transaction-details">
                  <span className="transaction-type">{transaction.type}</span>
                  <span className="transaction-amount">
                    ₹{transaction.amount}
                  </span>
                </div>
                <div className="transaction-meta">
                  <span>{transaction.date}</span>
                  <span className={`status ${transaction.status}`}>
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
