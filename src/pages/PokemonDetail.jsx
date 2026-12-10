import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getArtworkUrl } from "../utils/pokemonTheme";

const PokemonDetail = () => {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent((name || "").toLowerCase())}`)
      .then((res) => {
        if (!res.ok) throw new Error("No se encontró el Pokémon solicitado.");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setPokemon(data);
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
  }, [name]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center text-slate-500 animate-pulse">
        Cargando detalle del Pokémon...
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="rounded-xl bg-red-50 border border-red-200 p-5 mb-4 text-sm text-red-700">
          {error || "Error al cargar la ficha."}
        </div>
        <Link
          to="/"
          className="inline-block px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium"
        >
          Volver al inicio
        </Link>
      </div>
    );
  }

  const artwork =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    getArtworkUrl(pokemon.id);

  const prevId = pokemon.id > 1 ? pokemon.id - 1 : null;
  const nextId = pokemon.id < 30 ? pokemon.id + 1 : null;

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-700"
        >
          ← Volver al listado
        </Link>

        <div className="flex items-center gap-2">
          {prevId && (
            <Link
              to={`/pokemon/${prevId}`}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-red-500 text-xs font-mono text-slate-700 hover:text-red-600"
            >
              ← #{String(prevId).padStart(3, "0")}
            </Link>
          )}
          {nextId && (
            <Link
              to={`/pokemon/${nextId}`}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-red-500 text-xs font-mono text-slate-700 hover:text-red-600"
            >
              #{String(nextId).padStart(3, "0")} →
            </Link>
          )}
        </div>
      </div>

      <article className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-red-600 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Columna izquierda: Imagen y datos principales */}
        <div className="md:col-span-5 p-8 bg-slate-50/70 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-red-600 font-semibold">
              Detalle Pokédex
            </span>
            <span className="text-xs font-mono font-semibold text-red-700 bg-red-50 px-3 py-1 rounded-full border border-red-200">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
          </div>

          <div className="my-6 flex flex-col items-center text-center">
            <img
              src={artwork}
              alt={pokemon.name}
              className="w-48 h-48 object-contain"
            />
            <h1 className="mt-4 text-3xl font-bold capitalize text-slate-900">
              {pokemon.name}
            </h1>

            <div className="mt-3 flex flex-wrap gap-2 justify-center">
              {pokemon.types.map(({ type }) => (
                <span
                  key={type.name}
                  className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-red-600 text-white"
                >
                  {type.name}
                </span>
              ))}
            </div>
          </div>

          <div className="w-full grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 text-center">
            <div className="rounded-xl bg-white border border-slate-200 p-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-500">Altura</p>
              <p className="text-base font-semibold text-slate-900 mt-0.5">
                {(pokemon.height / 10).toFixed(1)} m
              </p>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-500">Peso</p>
              <p className="text-base font-semibold text-slate-900 mt-0.5">
                {(pokemon.weight / 10).toFixed(1)} kg
              </p>
            </div>
          </div>
        </div>

        {/* Columna derecha: Estadísticas solo con números y habilidades */}
        <div className="md:col-span-7 p-8 flex flex-col justify-center gap-7 bg-white">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-red-600 mb-3">
              Estadísticas Base
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {pokemon.stats.map((item) => (
                <div
                  key={item.stat.name}
                  className="rounded-xl bg-white border border-slate-200 p-3.5"
                >
                  <p className="text-xs capitalize text-slate-500">
                    {item.stat.name.replace("-", " ")}
                  </p>
                  <p className="text-xl font-bold font-mono text-slate-900 mt-1">
                    {item.base_stat}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-red-600 mb-3">
              Habilidades
            </h2>
            <div className="flex flex-wrap gap-2">
              {pokemon.abilities.map(({ ability, is_hidden }) => (
                <span
                  key={ability.name}
                  className="px-3.5 py-1.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium capitalize text-red-800"
                >
                  {ability.name.replace("-", " ")}
                  {is_hidden ? " (Oculta)" : ""}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};

export default PokemonDetail;
