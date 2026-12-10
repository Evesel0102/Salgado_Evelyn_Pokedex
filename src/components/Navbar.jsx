import { Link } from "react-router";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b-2 border-red-600">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="w-4 h-4 rounded-full bg-red-600 ring-4 ring-red-100 group-hover:scale-110 transition-transform" />
          <span className="font-bold tracking-wide text-lg text-slate-900">
            Pokédex <span className="text-red-600">SPA</span>
          </span>
        </Link>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700">
          PokeAPI · 30 Pokémon
        </span>
      </div>
    </header>
  );
};

export default Navbar;
