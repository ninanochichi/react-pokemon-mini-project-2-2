import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import FavoriteButton from "../components/FavoriteButton";

function Main() {
  const { data, status } = useSelector((state) => state.pokemon);
  const navigate = useNavigate();

  if (status === "loading")
    return <div className="text-center mt-20 text-2xl font-bold">포켓몬 데이터를 불러오는 중</div>;
  if (status === "failed") return <div className="text-center mt-20 text-red-500">데이터 로딩에 실패했습니다.</div>;

  return (
    <section className="p-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 bg-gray-100 min-h-screen">
      {data.map((pokemon) => (
        <div
          key={pokemon.id}
          onClick={() => navigate(`/detail/${pokemon.id}`)}
          className="relative bg-white p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer flex flex-col items-center border-2 border-transparent hover:border-yellow-400"
        >
          <div className="absolute top-3 right-3">
            <FavoriteButton pokemonId={pokemon.id} />
          </div>
          <img src={pokemon.frontImg} alt={pokemon.name} className="w-32 h-32" />
          <h3 className="mt-4 text-xl font-black text-gray-700 uppercase">{pokemon.name}</h3>
          <span className="text-gray-400 font-bold">No.{String(pokemon.id).padStart(3, "0")}</span>
        </div>
      ))}
    </section>
  );
}

export default Main;
