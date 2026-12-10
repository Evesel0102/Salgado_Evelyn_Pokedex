import { Link } from "react-router";
import { getArtworkUrl, getPokemonIdFromUrl } from "../utils/pokemonTheme";

const PokemonCard = ({ pokemon }) => {
  const id = getPokemonIdFromUrl(pokemon.url);
  const formattedId = String(id).padStart(3, "0");

  return (
    <Link
      to={`/pokemon/${pokemon.name}`}
      className="group rounded-2xl bg-white border border-slate-200 hover:border-red-500 p-4 transition-all duration-150 hover:-translate-y-0.5 shadow-xs hover:shadow-md flex flex-col items-center text-center"
    >
      <span className="self-end text-xs font-mono text-red-600 bg-red-50 border border-red-100 px-2.5 py-0.5 rounded-full">
        #{formattedId}
      </span>

      <div className="w-24 h-24 my-2 flex items-center justify-center rounded-full bg-slate-50 group-hover:bg-red-50/50 transition-colors">
        <img
          src={getArtworkUrl(id)}
          alt={pokemon.name}
          loading="lazy"
          className="w-20 h-20 object-contain"
        />
      </div>

      <h2 className="mt-1 font-semibold capitalize text-base text-slate-900 group-hover:text-red-600 transition-colors">
        {pokemon.name}
      </h2>
      <span className="mt-1 text-xs text-slate-500 group-hover:text-red-600">
        Ver detalle →
      </span>
    </Link>
  );
};

export default PokemonCard;
