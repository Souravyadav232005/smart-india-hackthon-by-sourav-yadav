// src/services/authService.js
import CryptoJS from "crypto-js";

const SECRET_KEY = "rural-bank-secret-2024";

class AuthService {
  async login(userId, password, otp) {
    // Simulate API call with delay
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo validation - in real app, this would call backend API
        if (userId && password && otp === "123456") {
          const userData = {
            userId: userId,
            name: "Rural User",
            accountNumber: "1234567890",
            ifscCode: "RBIN0001234",
            mobileNumber: "9876543210",
            balance: 12500.5,
          };
          resolve(userData);
        } else {
          reject(new Error("Invalid credentials or OTP"));
        }
      }, 1000);
    });
  }

  async sendOTP(userId) {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ success: true }), 500);
    });
  }

  async verifyIdentity(mobileNumber, aadhaarNumber) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mobileNumber && aadhaarNumber) {
          resolve({ success: true });
        } else {
          reject(new Error("Identity verification failed"));
        }
      }, 1000);
    });
  }

  async resetPassword(mobileNumber, aadhaarNumber, newPassword, otp) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Encrypt password (in real app, this would be sent to backend)
        const encryptedPassword = CryptoJS.AES.encrypt(
          newPassword,
          SECRET_KEY
        ).toString();
        resolve({ success: true });
      }, 1000);
    });
  }

  async getUserData(userId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          balance: 12500.5,
          recentTransactions: [
            {
              type: "Transfer",
              amount: 1500,
              date: "2024-01-15",
              status: "completed",
            },
            {
              type: "Deposit",
              amount: 5000,
              date: "2024-01-10",
              status: "completed",
            },
            {
              type: "Withdrawal",
              amount: 2000,
              date: "2024-01-05",
              status: "completed",
            },
          ],
        });
      }, 500);
    });
  }
}

export const authService = new AuthService();
