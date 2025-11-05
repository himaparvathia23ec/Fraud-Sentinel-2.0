import { Transaction, DecisionStatus, PredictionResponse } from '../types';

const verifiedUpiIds = [
  'safe@upi', 
  'verified@bank', 
  'trusted@pay', 
  'safe@user', 
  'regular@user', 
  'highvalue@corp',
  'john.doe@okbank',
  'payments@mybusiness',
  'jane.smith12@paytm'
];
const suspiciousUpiIds = [
  'warn@upi', 
  'suspicious@user', 
  'delay@pay',
  'temp_user_772@randompay',
  'refund-dept@glitchpay',
  'urgentpayment@caution'
];
const fraudulentUpiIds = [
  'fraud@scam', 
  'blocked@upi', 
  'fake@bank',
  'w1nn3r@freelotto',
  'tax_refund@gov-impersonator.net',
  'customs_fee@scam.biz'
];


const initialTransactions: Transaction[] = [
  { id: 'TXN758473', amount: 150.75, time: new Date(Date.now() - 3600000).toISOString(), accountId: 'safe@upi', status: DecisionStatus.SAFE },
  { id: 'TXN938475', amount: 95000.00, time: new Date(Date.now() - 7200000).toISOString(), accountId: 'highvalue@corp', status: DecisionStatus.SUSPICIOUS },
  { id: 'TXN103847', amount: 5000.00, time: new Date(Date.now() - 10800000).toISOString(), accountId: 'fraud@scam', status: DecisionStatus.FRAUD },
  { id: 'TXN583921', amount: 25.50, time: new Date(Date.now() - 14400000).toISOString(), accountId: 'verified@bank', status: DecisionStatus.SAFE },
  { id: 'TXN384012', amount: 12000.00, time: new Date(Date.now() - 18000000).toISOString(), accountId: 'suspicious@user', status: DecisionStatus.SUSPICIOUS },
];

/**
 * Fetches the initial list of transactions.
 * @returns A promise that resolves to an array of transactions.
 */
export const getInitialTransactions = async (): Promise<Transaction[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initialTransactions);
    }, 500);
  });
};

/**
 * Sends transaction details to the backend for fraud prediction.
 * @param amount - The transaction amount.
 * @param accountId - The account or UPI ID.
 * @returns A promise that resolves to a prediction response.
 */
export const predictTransaction = async (amount: number, accountId: string): Promise<PredictionResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let decision: DecisionStatus;
      let confidence: number;
      const lowerCaseAccountId = accountId.toLowerCase();

      if (fraudulentUpiIds.includes(lowerCaseAccountId)) {
        decision = DecisionStatus.FRAUD;
        confidence = 0.99;
      } else if (suspiciousUpiIds.includes(lowerCaseAccountId) || amount > 50000) {
        decision = DecisionStatus.SUSPICIOUS;
        confidence = amount > 50000 ? 0.88 : 0.75;
      } else if (verifiedUpiIds.includes(lowerCaseAccountId)) {
        decision = DecisionStatus.SAFE;
        confidence = 0.95;
      }
      else {
        decision = DecisionStatus.SAFE;
        confidence = 0.90; // Default to safe for unknown IDs
      }

      resolve({ decision, confidence });
    }, 750); // Simulate network latency
  });
};