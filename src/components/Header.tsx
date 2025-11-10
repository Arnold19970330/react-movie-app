import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-zinc-900 text-white py-4 shadow-md sticky top-0 z-50 px-20">
      <div className="flex justify-between items-center w-full">
        {/* Logo / Title */}
        <Link to="/" className="text-2xl font-bold text-yellow-400 hover:text-yellow-300 transition">
          🎬 MovieApp
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-6">
          <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link to="/" className="hover:text-yellow-400 transition">Movies</Link>
          <Link to="/favorites" className="hover:text-yellow-400 transition">❤️ Favorites</Link>
        </nav>
      </div>
    </header>
  );
}
