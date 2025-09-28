// src/contexts/FraudContext.jsx
import React, { createContext, useState, useContext, useCallback } from "react";
import { fraudService } from "../services/fraudService";

const FraudContext = createContext();

export const useFraud = () => {
  const context = useContext(FraudContext);
  if (!context) {
    throw new Error("useFraud must be used within FraudProvider");
  }
  return context;
};

export const FraudProvider = ({ children }) => {
  const [suspiciousActivities, setSuspiciousActivities] = useState([]);

  const analyzeTransaction = useCallback(async (transactionData) => {
    try {
      const analysis = await fraudService.analyzeTransaction(transactionData);

      if (analysis.riskScore > 70) {
        setSuspiciousActivities((prev) => [
          ...prev,
          {
            ...transactionData,
            riskScore: analysis.riskScore,
            timestamp: new Date().toISOString(),
          },
        ]);
      }

      return analysis;
    } catch (error) {
      console.error("Fraud analysis error:", error);
      return { riskScore: 0, isSuspicious: false, reasons: [] };
    }
  }, []);

  const value = {
    analyzeTransaction,
    suspiciousActivities,
  };

  return (
    <FraudContext.Provider value={value}>{children}</FraudContext.Provider>
  );
};
