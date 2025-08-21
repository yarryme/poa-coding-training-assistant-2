import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white shadow-md p-4">
      <div className="max-w-5xl mx-auto flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 mr-3" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 11-2 0V4H6v12a1 1 0 11-2 0V4zm5 4a1 1 0 100 2h2a1 1 0 100-2H9zm-1 4a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">PoA 코딩 교육 도우미</h1>
          <p className="text-sm text-gray-500">입원 시 상병(Present On Admission) 코딩 지침 학습</p>
        </div>
      </div>
    </header>
  );
};

export default Header;