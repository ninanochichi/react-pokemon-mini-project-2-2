import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data } = useSelector((state) => state.pokemon);
  const navigate = useNavigate();

  const filteredPokemon = data.filter((p) => p.name.includes(searchTerm));

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto mb-10">
        <input
          type="text"
          placeholder="포켓몬 이름을 입력하세요..."
          className="w-full p-4 rounded-2xl border-4 border-yellow-400 shadow-lg focus:outline-none text-xl font-bold"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredPokemon.map((pokemon) => (
          <div
            key={pokemon.id}
            onClick={() => navigate(`/detail/${pokemon.id}`)}
            className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl cursor-pointer flex flex-col items-center border-2 border-transparent hover:border-yellow-400 transition-all"
          >
            <img
              src={pokemon.frontImg}
              alt={pokemon.name}
              className="w-24 h-24"
            />
            <h3 className="mt-2 text-lg font-black text-gray-700 uppercase">
              {pokemon.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
