# Fraud Sentinel 2.0 — Detect Smarter. Prevent Faster.

Fraud Sentinel 2.0 is an AI-powered, real-time fraud detection dashboard that helps users identify and block fraudulent transactions before they happen. It simulates a secure digital payment system that classifies transactions as Safe, Suspicious, or Fraudulent — allowing users to make informed decisions instantly.

---

## Overview

In today’s world of digital transactions, online fraud is a growing challenge. Most systems detect fraud after it occurs, leading to losses and trust issues. Fraud Sentinel 2.0 changes that by combining real-time prediction, intelligent detection logic, and a clean user interface to identify suspicious activity before it happens.  

The dashboard is inspired by real payment systems and includes simulated payment confirmation and PIN authentication for a realistic experience.

---

## Key Features

- **Rule-Based Risk Detection** – Classifies transactions as Safe, Suspicious, or Fraudulent based on predefined logic and data patterns.
- **Dynamic Pattern Recognition** – Automatically blocks any UPI ID ending in `@scam` and flags any ending in `@corp` as suspicious.
- **Transaction Blocking** – High-risk and fraudulent transactions are automatically blocked.
- **User Confirmation for Suspicious Activity** – If a transaction is flagged as suspicious (e.g., high amount or risky UPI), the user must confirm before proceeding.
- **PIN Verification** – A simulated secure step requiring PIN entry (`1234`) before completing any transaction.
- **Transaction Advisor Panel** – Users can input a transaction amount and UPI ID to check the risk in real time.
- **Dynamic Dashboard** – Displays total transactions, fraud count, and suspicious activity rate with clear color coding.
- **Live Transaction History** – Every checked transaction is automatically added to the history table.
- **Clean and Responsive UI** – Built using React and Tailwind CSS with a dark, modern theme.

---

## UPI Reference Categories

The system uses a combination of static lists and dynamic rules for classification.

| Category | Example UPI IDs / Rules | Action |
|-----------|----------------|--------|
| **Verified** | `safe@upi`, `verified@bank`, `trusted@pay` | Processed immediately. |
| **Suspicious**| `warn@upi`, `suspicious@user`, `delay@pay`, or any UPI ending in `@corp` | Displays a warning and asks for confirmation. |
| **Fraudulent**| `fraud@scam`, `blocked@upi`, `fake@bank`, or any UPI ending in `@scam` | Automatically blocked. |

---

## System Workflow

1.  A user enters transaction details (amount and UPI ID) into the **Transaction Advisor**.
2.  Upon clicking "Proceed Transaction," the system requests a **security PIN** (demo PIN: `1234`).
3.  Once the PIN is verified, the data is processed by the **mock fraud detection service** running in the browser.
4.  The service classifies the transaction as **Fraudulent**, **Suspicious**, or **Safe** based on the UPI ID and amount.
5.  The result is sent back to the UI and displayed instantly with a corresponding alert.
6.  Safe and confirmed-suspicious transactions are added to the **Transaction History** table in real time.

---

## Tech Stack

The current version is a fully interactive **frontend simulation**. The backend logic is mocked to demonstrate the complete user flow without requiring a separate server.

| Component | Technology |
|------------|-------------|
| **Frontend** | React (with Vite), TypeScript |
| **Styling** | Tailwind CSS (with a custom dark theme) |
| **State Management**| React Hooks (`useState`, `useEffect`) |
| **Logic** | Simulated backend service in TypeScript |

---

## Installation and Setup

To run this project locally, you only need Node.js and npm installed.

### 1. Set Up the Project
Clone or download the project files into a new directory.

### 2. Install Dependencies
Open your terminal, navigate to the project directory, and run:
```bash
npm install
```

### 3. Run the Application
Once the installation is complete, start the development server:
```bash
npm run dev
```
The application will be accessible at **http://localhost:5173/** (or the next available port).

---

## Folder Structure

```
fraud-sentinel-2.0/
│
├── components/
│   ├── Header.tsx
│   ├── icons.tsx
│   ├── SummaryCard.tsx
│   ├── TransactionAdvisor.tsx
│   └── TransactionHistory.tsx
│
├── services/
│   └── fraudService.ts
│
├── App.tsx
├── index.html
├── index.tsx
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

---

## Future Improvements

-   **Integrate a Real Backend** – Replace the mock service with a real backend (e.g., Python/Flask or Node.js/Express) to handle API requests.
-   **Add a Persistent Database** – Use a database like PostgreSQL or MongoDB to store transaction history permanently.
-   **Develop an ML Model** – Integrate a machine learning model (e.g., Random Forest, XGBoost) for more sophisticated and adaptive fraud detection.
-   **User Authentication** – Add user profiles and authentication to create a multi-user environment.
-   **Data Visualization** – Include charts and graphs for detailed analytics on transaction patterns.

---

## License

This project is licensed under the MIT License.
