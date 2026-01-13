import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Favorites() {
  const { data, favorites } = useSelector((state) => state.pokemon);
  const navigate = useNavigate();

  const favoritePokemon = data.filter((p) => favorites.includes(p.id));

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-black text-gray-800 mb-10 text-center uppercase">
        나의 찜목록 ⭐
      </h2>
      {favoritePokemon.length === 0 ? (
        <div className="text-center text-gray-400 text-xl font-bold mt-20">
          아직 찜한 포켓몬이 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {favoritePokemon.map((pokemon) => (
            <div
              key={pokemon.id}
              onClick={() => navigate(`/detail/${pokemon.id}`)}
              className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-2xl cursor-pointer flex flex-col items-center border-2 border-transparent hover:border-yellow-400 transition-all"
            >
              <img
                src={pokemon.frontImg}
                alt={pokemon.name}
                className="w-32 h-32"
              />
              <h3 className="mt-4 text-xl font-black text-gray-700 uppercase">
                {pokemon.name}
              </h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
