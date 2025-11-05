import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import TransactionHistory from './components/TransactionHistory';
import TransactionAdvisor from './components/TransactionAdvisor';
import { getInitialTransactions } from './services/fraudService';
import { Transaction, DecisionStatus } from './types';
import { BanknotesIcon, ShieldCheckIcon, ShieldExclamationIcon } from './components/icons';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      const data = await getInitialTransactions();
      setTransactions(data);
    };
    fetchTransactions();
  }, []);

  const handleNewPrediction = (newTransaction: Transaction) => {
    setTransactions(prevTransactions => [newTransaction, ...prevTransactions]);
  };

  const summaryStats = useMemo(() => {
    const total = transactions.length;
    const fraudCount = transactions.filter(t => t.status === DecisionStatus.FRAUD).length;
    const suspiciousCount = transactions.filter(t => t.status === DecisionStatus.SUSPICIOUS).length;
    const suspiciousRate = total > 0 ? ((fraudCount + suspiciousCount) / total) * 100 : 0;
    
    return {
      total,
      fraudCount,
      suspiciousRate,
    };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-slate-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
          <SummaryCard 
            title="Total Transactions" 
            value={summaryStats.total} 
            icon={<BanknotesIcon className="w-8 h-8 text-green-400" />}
            borderColor="border-green-500"
          />
          <SummaryCard 
            title="Fraudulent Transactions" 
            value={summaryStats.fraudCount} 
            icon={<ShieldExclamationIcon className="w-8 h-8 text-red-400" />}
            borderColor="border-red-500"
          />
          <SummaryCard 
            title="Suspicious Activity Rate" 
            value={`${summaryStats.suspiciousRate.toFixed(1)}%`}
            icon={<ShieldCheckIcon className="w-8 h-8 text-orange-400" />}
            borderColor="border-orange-500"
          />
        </div>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TransactionHistory transactions={transactions} />
          </div>
          <div className="lg:col-span-1">
            <TransactionAdvisor onNewPrediction={handleNewPrediction} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
