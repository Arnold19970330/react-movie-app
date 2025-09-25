export default function Header() {
  return (
    <header className="bg-zinc-900 text-white py-4 shadow-md sticky top-0 z-50 px-20">
      <div className="flex justify-between items-center w-full">
        {/* Logo / Title */}
        <h1 className="text-2xl font-bold text-yellow-400">
          🎬 MovieApp
        </h1>

        {/* Navigation */}
        <nav className="hidden md:flex gap-6">
          <a href="/" className="hover:text-yellow-400 transition">Home</a>
          <a href="/movies" className="hover:text-yellow-400 transition">Movies</a>
          <a href="/about" className="hover:text-yellow-400 transition">About</a>
        </nav>
      </div>
    </header>
  );
}
