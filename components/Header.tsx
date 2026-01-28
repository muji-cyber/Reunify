
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-6 text-center">
      <div className="inline-block p-3 mb-4 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white shadow-lg">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </div>
      <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Reunify</h1>
      <p className="mt-2 text-lg text-gray-600 font-light max-w-xl mx-auto">
        Reconnect with your inner child. Upload a photo of yourself as a kid and as an adult, and we'll bring them together in a single memory.
      </p>
    </header>
  );
};

export default Header;
