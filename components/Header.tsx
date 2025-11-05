import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center lg:text-left">
      <h1 className="text-3xl sm:text-4xl font-bold text-lime-400 tracking-tight">
        Fraud Sentinel 2.0
      </h1>
      <p className="mt-2 text-lg text-slate-400">
        Detect Smarter. Prevent Faster.
      </p>
    </header>
  );
};

export default Header;
