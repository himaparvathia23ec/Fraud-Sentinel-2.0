import React from 'react';
import { Transaction, DecisionStatus } from '../types';
import { ClockIcon, HashtagIcon, UserIcon, CurrencyDollarIcon } from './icons';

interface TransactionHistoryProps {
  transactions: Transaction[];
}

const StatusBadge: React.FC<{ status: DecisionStatus }> = ({ status }) => {
  const baseClasses = "px-3 py-1 text-xs font-medium rounded-full inline-block";
  let colorClasses = "";

  switch (status) {
    case DecisionStatus.FRAUD:
      colorClasses = "bg-red-500/10 text-red-400";
      break;
    case DecisionStatus.SUSPICIOUS:
      colorClasses = "bg-orange-500/10 text-orange-400";
      break;
    case DecisionStatus.SAFE:
      colorClasses = "bg-green-500/10 text-green-400";
      break;
  }
  return <span className={`${baseClasses} ${colorClasses}`}>{status}</span>;
};


const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-slate-700 h-full">
      <h2 className="text-xl font-semibold text-white mb-4">Transaction History</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-slate-600 text-sm text-slate-400">
            <tr>
              <th className="p-3"><HashtagIcon className="inline w-4 h-4 mr-1"/>ID</th>
              <th className="p-3"><CurrencyDollarIcon className="inline w-4 h-4 mr-1"/>Amount</th>
              <th className="p-3"><ClockIcon className="inline w-4 h-4 mr-1"/>Time</th>
              <th className="p-3"><UserIcon className="inline w-4 h-4 mr-1"/>Account/UPI ID</th>
              <th className="p-3">Decision</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn, index) => (
              <tr key={txn.id + index} className="border-b border-slate-700 hover:bg-slate-800 transition-colors duration-200">
                <td className="p-3 font-mono text-sm text-slate-300">{txn.id}</td>
                <td className="p-3 text-white font-semibold">
                  ${txn.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="p-3 text-sm text-slate-400">{new Date(txn.time).toLocaleTimeString()}</td>
                <td className="p-3 text-sm text-slate-300">{txn.accountId}</td>
                <td className="p-3">
                  <StatusBadge status={txn.status} />
                </td>
              </tr>
            ))}
             {transactions.length === 0 && (
                <tr>
                    <td colSpan={5} className="text-center p-8 text-slate-500">No transactions yet.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;
