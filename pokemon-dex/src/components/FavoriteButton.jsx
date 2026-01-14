import { useDispatch, useSelector } from "react-redux";
import { addToFavorite, removeFromFavorite } from "../RTK/favoriteSlice";

function FavoriteButton({ pokemonId }) {
  const dispatch = useDispatch();
  const favoriteIds = useSelector((state) => state.favorite.ids);
  const isFavorite = favoriteIds.includes(pokemonId);

  const handleClick = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFromFavorite(pokemonId));
    } else {
      dispatch(addToFavorite(pokemonId));
    }
  };

  return (
    <button onClick={handleClick} className="text-2xl hover:scale-110 transition-transform">
      {isFavorite ? "❤️" : "🤍"}
    </button>
  );
}

export default FavoriteButton;
