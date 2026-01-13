import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Main from "./pages/Main";
import Detail from "./pages/Detail";
import Search from "./pages/Search";
import Favorites from "./pages/Favorites";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchPokemonData } from "./RTK/pokemonSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPokemonData());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <nav className="flex justify-center gap-10 p-5 bg-gray-800 text-white font-bold">
        <Link to="/" className="hover:text-yellow-400">
          메인
        </Link>
        <Link to="/search" className="hover:text-yellow-400">
          검색
        </Link>
        <Link to="/favorites" className="hover:text-yellow-400">
          찜목록
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/search" element={<Search />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
