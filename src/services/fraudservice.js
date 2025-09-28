// src/services/fraudService.js
class FraudService {
  async analyzeTransaction(transactionData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        let riskScore = 0;
        const reasons = [];

        // Fraud detection rules
        if (transactionData.amount > 50000) {
          riskScore += 30;
          reasons.push("Large transaction amount");
        }

        if (this.isUnusualTime()) {
          riskScore += 25;
          reasons.push("Unusual transaction time");
        }

        if (this.isFirstTimeRecipient(transactionData.toAccount)) {
          riskScore += 20;
          reasons.push("First time transaction with recipient");
        }

        if (transactionData.amount > 100000) {
          riskScore += 40;
          reasons.push("Very large amount - requires additional verification");
        }

        // Check for round numbers (potential fraud indicator)
        if (transactionData.amount % 1000 === 0) {
          riskScore += 10;
          reasons.push("Round number transaction");
        }

        resolve({
          riskScore: Math.min(riskScore, 100),
          isSuspicious: riskScore > 50,
          reasons,
        });
      }, 300);
    });
  }

  isUnusualTime() {
    const hour = new Date().getHours();
    return hour < 6 || hour > 22; // Unusual if between 10 PM and 6 AM
  }

  isFirstTimeRecipient(accountNumber) {
    // Simulate check - in real app, this would check transaction history
    return Math.random() > 0.7; // 30% chance of being first time
  }
}

export const fraudService = new FraudService();
