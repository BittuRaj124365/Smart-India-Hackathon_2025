export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-gradient-to-r from-ecoGreen to-green-700 text-white shadow-lg sticky top-0 z-10">
      <h1 className="text-2xl font-extrabold tracking-wide">Dashboard</h1>
      <nav className="space-x-4">
        <button className="hover:bg-white hover:text-ecoGreen px-3 py-1 rounded-md transition-all">
          Dashboard
        </button>
        <button className="hover:bg-white hover:text-ecoGreen px-3 py-1 rounded-md transition-all">
          Leaderboard
        </button>
        <button className="hover:bg-white hover:text-ecoGreen px-3 py-1 rounded-md transition-all">
          Rewards
        </button>
      </nav>
    </header>
  );
}