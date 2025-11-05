import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  borderColor: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon, borderColor }) => {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 border-l-4 ${borderColor} flex items-center space-x-4 transition-all duration-300 hover:bg-slate-800`}>
      <div className="flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-slate-400 text-sm">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
};

export default SummaryCard;
