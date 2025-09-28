// src/services/transactionService.js
class TransactionService {
  async processTransaction(transactionData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate transaction processing with 95% success rate
        if (Math.random() > 0.05) {
          resolve({
            success: true,
            transactionId: "TXN" + Date.now(),
            timestamp: new Date().toISOString(),
            amount: transactionData.amount,
            recipient: transactionData.recipientAccount,
          });
        } else {
          resolve({
            success: false,
            error:
              "Transaction failed due to technical issues. Please try again.",
          });
        }
      }, 2000);
    });
  }

  async validateAccount(accountNumber) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simple account validation
        const isValid =
          accountNumber.length === 10 || accountNumber.length === 12;
        resolve({ isValid, accountExists: isValid });
      }, 500);
    });
  }
}

export const transactionService = new TransactionService();
