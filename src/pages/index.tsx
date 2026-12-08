import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold">Cricket Live Score Dashboard</h1>
      <p>Fetch live scores and updates powered by the Sportmicro API.</p>
    </div>
  );
};

export default Home;