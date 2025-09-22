const Home = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-100 text-slate-800">
      <div className="text-center max-w-md px-6">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to <span className="text-yellow-400">Bitzone</span>
        </h1>
        <p className="text-lg mb-6 text-gray-600">
          Manage your Agents, Players, Deposits, and Reports all in one place.
        </p>
        <button className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 rounded-lg shadow-md text-lg font-semibold transition">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Home;
