import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const pokemon = useSelector((state) =>
    state.pokemon.data.find((p) => p.id === Number(id))
  );

  if (!pokemon)
    return (
      <div className="text-center mt-20">포켓몬 정보를 찾을 수 없습니다.</div>
    );

  return (
    <div className="flex flex-col items-center p-10 bg-gray-50 min-h-screen">
      <button
        onClick={() => navigate(-1)}
        className="mb-10 px-6 py-2 bg-gray-800 text-white rounded-full font-bold hover:bg-gray-700 transition-all"
      >
        ← 뒤로 가기
      </button>

      <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center max-w-lg w-full border-4 border-yellow-400">
        <div className="flex gap-4">
          <img
            src={pokemon.frontImg}
            alt={pokemon.name}
            className="w-48 h-48"
          />
          <img src={pokemon.backImg} alt={pokemon.name} className="w-48 h-48" />
        </div>

        <h2 className="text-4xl font-black text-gray-800 uppercase mt-6">
          {pokemon.name}
        </h2>
        <p className="text-gray-400 text-xl font-bold mb-6">
          No.{String(pokemon.id).padStart(3, "0")}
        </p>

        <div className="bg-gray-100 p-6 rounded-2xl w-full text-center">
          <p className="text-gray-700 text-lg leading-relaxed font-medium">
            {pokemon.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Detail;
