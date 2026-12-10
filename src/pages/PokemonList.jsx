import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";

const PokemonList = () => {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetch("https://pokeapi.co/api/v2/pokemon?limit=30")
      .then((res) => {
        if (!res.ok) throw new Error("No se pudo conectar con PokeAPI.");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setPokemons(data.results || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const filtered = pokemons.filter((p) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    const urlParts = p.url.split("/").filter(Boolean);
    const id = urlParts[urlParts.length - 1];
    return p.name.toLowerCase().includes(query) || id === query.replace("#", "");
  });

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="rounded-2xl bg-white border border-slate-200 border-l-4 border-l-red-600 p-6 mb-8 shadow-xs">
        <p className="text-xs font-mono uppercase tracking-wider text-red-600 mb-1">
          Catálogo Pokédex
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
          Listado de Pokémon
        </h1>
        <p className="text-sm text-slate-600 mb-5">
          Haz clic en cualquier tarjeta para ver su información y estadísticas.
        </p>

        <div className="max-w-sm">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre o número (ej. pikachu o 25)..."
            className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
          />
        </div>
      </div>

      {loading && (
        <div className="py-16 text-center text-slate-500 animate-pulse">
          Cargando Pokémon...
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="text-xs text-slate-500 mb-4">
            Mostrando <span className="font-semibold text-red-600">{filtered.length}</span> de {pokemons.length} Pokémon
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {filtered.map((pokemon) => (
              <PokemonCard key={pokemon.name} pokemon={pokemon} />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default PokemonList;
