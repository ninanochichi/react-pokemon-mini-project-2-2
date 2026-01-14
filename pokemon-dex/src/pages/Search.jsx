import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getRegExp } from "korean-regexp";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const navigate = useNavigate();

  const { data } = useSelector((state) => state.pokemon);
  const filteredPokemon = query ? data.filter((pokemon) => getRegExp(query).test(pokemon.name)) : [];

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredPokemon.map((pokemon) => (
          <div
            key={pokemon.id}
            onClick={() => navigate(`/detail/${pokemon.id}`)}
            className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl cursor-pointer flex flex-col items-center border-2 border-transparent hover:border-yellow-400 transition-all"
          >
            <img src={pokemon.frontImg} alt={pokemon.name} className="w-24 h-24" />
            <h3 className="mt-2 text-lg font-black text-gray-700 uppercase">{pokemon.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
