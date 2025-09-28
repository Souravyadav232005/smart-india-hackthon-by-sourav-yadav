// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { FraudProvider } from "./contexts/FraudContext";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Transaction from "./components/Transaction";
import ForgotPassword from "./components/ForgotPassword";
import "./styles/App.css";

function App() {
  return (
    <FraudProvider>
      <AuthProvider>
        <Router>
          <div className="app">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/transaction" element={<Transaction />} />
              <Route path="/" element={<Navigate to="/login" replace />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </FraudProvider>
  );
}

export default App;
