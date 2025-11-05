import React, { useState, FormEvent, useEffect } from 'react';
import { predictTransaction } from '../services/fraudService';
import { Transaction, DecisionStatus, PredictionResponse } from '../types';
import { ShieldCheckIcon, ShieldExclamationIcon, InformationCircleIcon, LockClosedIcon, XMarkIcon } from './icons';

interface TransactionAdvisorProps {
  onNewPrediction: (transaction: Transaction) => void;
}

// Result Display Component
const ResultDisplay: React.FC<{ result: PredictionResponse, message?: string }> = ({ result, message: customMessage }) => {
    let icon, title, message, colors;

    switch(result.decision) {
        case DecisionStatus.FRAUD:
            icon = <ShieldExclamationIcon className="w-12 h-12 text-red-400" />;
            title = "Transaction Blocked";
            message = customMessage || "This transaction was blocked due to a high fraud risk.";
            colors = "bg-red-500/10 border-red-500/50 text-red-300";
            break;
        case DecisionStatus.SUSPICIOUS:
            icon = <InformationCircleIcon className="w-12 h-12 text-orange-400" />;
            title = "Transaction Successful";
            message = customMessage || "Transaction was manually approved and has been processed.";
            colors = "bg-orange-500/10 border-orange-500/50 text-orange-300";
            break;
        default:
            icon = <ShieldCheckIcon className="w-12 h-12 text-green-400" />;
            title = "Transaction Successful";
            message = customMessage || "This transaction was successful and has been processed.";
            colors = "bg-green-500/10 border-green-500/50 text-green-300";
    }

    return (
        <div className={`p-4 mt-6 rounded-lg border text-center flex flex-col items-center animate-fade-in ${colors}`}>
            {icon}
            <h3 className="text-lg font-bold mt-2 text-white">{title}</h3>
            <p className="text-sm mt-1">{message}</p>
            <p className="text-xs mt-2 text-slate-400">Confidence: {(result.confidence * 100).toFixed(0)}%</p>
        </div>
    );
};

// Main Component
const TransactionAdvisor: React.FC<TransactionAdvisorProps> = ({ onNewPrediction }) => {
  const [amount, setAmount] = useState('');
  const [accountId, setAccountId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [predictionResult, setPredictionResult] = useState<PredictionResponse | null>(null);

  // State for new flow
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [pendingTransaction, setPendingTransaction] = useState<{ amount: number; accountId: string; } | null>(null);
  const [pendingPrediction, setPendingPrediction] = useState<PredictionResponse | null>(null);

  useEffect(() => {
    // Add fade-in animation class for result display
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in {
        animation: fadeIn 0.5s ease-out forwards;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const resetForm = () => {
    setAmount('');
    setAccountId('');
    setPendingTransaction(null);
  };
  
  const handleInitiateTransaction = (e: FormEvent) => {
    e.preventDefault();
    if (!amount || !accountId) return;
    setPendingTransaction({ amount: parseFloat(amount), accountId });
    setPredictionResult(null); // Clear previous results
    setIsPinModalOpen(true);
  };

  const handlePinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (pin !== '1234') {
      setPinError('Invalid PIN. Please try again.');
      return;
    }
    
    setPinError('');
    setIsPinModalOpen(false);
    setPin('');

    if (!pendingTransaction) return;

    setIsLoading(true);
    const result = await predictTransaction(pendingTransaction.amount, pendingTransaction.accountId);
    setIsLoading(false);

    if (result.decision === DecisionStatus.FRAUD) {
      setPredictionResult(result);
      resetForm();
    } else if (result.decision === DecisionStatus.SUSPICIOUS) {
      setPendingPrediction(result);
      setIsConfirmationOpen(true);
    } else { // SAFE
      setPredictionResult(result);
      const newTx: Transaction = {
        id: `TXN${Math.floor(Math.random() * 900000) + 100000}`,
        amount: pendingTransaction.amount,
        accountId: pendingTransaction.accountId,
        time: new Date().toISOString(),
        status: result.decision,
      };
      onNewPrediction(newTx);
      resetForm();
    }
  };
  
  const handleConfirmSuspicious = () => {
    if (!pendingTransaction || !pendingPrediction) return;
    
    const newTx: Transaction = {
      id: `TXN${Math.floor(Math.random() * 900000) + 100000}`,
      amount: pendingTransaction.amount,
      accountId: pendingTransaction.accountId,
      time: new Date().toISOString(),
      status: DecisionStatus.SUSPICIOUS,
    };
    onNewPrediction(newTx);
    setPredictionResult(pendingPrediction);
    
    setIsConfirmationOpen(false);
    resetForm();
    setPendingPrediction(null);
  };

  const handleCancelSuspicious = () => {
    setIsConfirmationOpen(false);
    resetForm();
    setPendingPrediction(null);
  };


  return (
    <>
      <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 sticky top-8">
        <h2 className="text-xl font-semibold text-white mb-4">Transaction Advisor</h2>
        <form onSubmit={handleInitiateTransaction}>
          <div className="space-y-4">
            <div>
              <label htmlFor="accountId" className="block text-sm font-medium text-slate-300 mb-1">
                Account/UPI ID
              </label>
              <input
                type="text"
                id="accountId"
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                placeholder="e.g., user@upi"
                className="w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-white placeholder-slate-400 focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition"
                required
              />
            </div>
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-slate-300 mb-1">
                Amount (₹)
              </label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g., 1250.50"
                className="w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-white placeholder-slate-400 focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-6 bg-lime-500 text-slate-900 font-bold py-2 px-4 rounded-md hover:bg-lime-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Checking...
              </>
            ) : (
              'Proceed Transaction'
            )}
          </button>
        </form>
        {predictionResult && <ResultDisplay result={predictionResult} />}
      </div>

      {/* PIN Modal */}
      {isPinModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 max-w-sm w-full relative">
                  <button onClick={() => setIsPinModalOpen(false)} className="absolute top-3 right-3 text-slate-400 hover:text-white">
                      <XMarkIcon className="w-6 h-6" />
                  </button>
                  <div className="text-center">
                      <LockClosedIcon className="w-12 h-12 mx-auto text-lime-400 mb-4" />
                      <h3 className="text-lg font-medium text-white">Enter Security PIN</h3>
                      <p className="text-sm text-slate-400 mt-1">Please authorize this transaction.</p>
                      <p className="text-xs text-slate-500 mt-2">(Hint: The demo PIN is 1234)</p>
                  </div>
                  <form onSubmit={handlePinSubmit} className="mt-6">
                      <input
                          type="password"
                          value={pin}
                          onChange={(e) => { setPin(e.target.value); setPinError(''); }}
                          maxLength={4}
                          className="w-full text-center text-2xl tracking-[1rem] bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-white placeholder-slate-400 focus:ring-2 focus:ring-lime-500 focus:border-lime-500 transition"
                          required
                      />
                      {pinError && <p className="text-red-400 text-sm mt-2 text-center">{pinError}</p>}
                      <button type="submit" className="w-full mt-4 bg-lime-500 text-slate-900 font-bold py-2 px-4 rounded-md hover:bg-lime-400 transition">
                          Authorize
                      </button>
                  </form>
              </div>
          </div>
      )}
      
      {/* Confirmation Modal */}
      {isConfirmationOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 max-w-sm w-full text-center">
            <InformationCircleIcon className="w-12 h-12 mx-auto text-orange-400 mb-4" />
            <h3 className="text-lg font-medium text-white">Suspicious Transaction</h3>
            <p className="text-sm text-slate-300 mt-2">Our system has flagged this transaction as potentially suspicious. Please review the details carefully.</p>
            <p className="text-sm text-slate-400 mt-1">Do you wish to continue?</p>
            <div className="flex justify-center space-x-4 mt-6">
              <button onClick={handleCancelSuspicious} className="px-6 py-2 rounded-md bg-slate-700 hover:bg-slate-600 text-white font-medium transition">
                Cancel
              </button>
              <button onClick={handleConfirmSuspicious} className="px-6 py-2 rounded-md bg-orange-500 hover:bg-orange-400 text-white font-bold transition">
                Continue Anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TransactionAdvisor;