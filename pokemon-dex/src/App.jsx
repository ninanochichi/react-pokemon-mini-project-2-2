import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";

import { Suspense, lazy } from "react";
const Main = lazy(() => import("./pages/Main"));
const Detail = lazy(() => import("./pages/Detail"));
const Search = lazy(() => import("./pages/Search"));
const Favorites = lazy(() => import("./pages/Favorites"));

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchPokemonData } from "./RTK/pokemonSlice";

function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchPokemonData());
  }, [dispatch]);

  return (
    <>
      <h1
        style={{
          borderTop: "3px solid red",
          backgroundColor: "black",
          color: "white",
          padding: "10px",
          textAlign: "center",
        }}
      >
        Pokedex
      </h1>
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
        <input
          type="text"
          placeholder="포켓몬 검색"
          value={searchTerm}
          onChange={(e) => {
            const value = e.target.value;
            setSearchTerm(value);
            navigate(`/search?query=${value}`);
          }}
          className="px-4 py-2 rounded-lg text-black"
        />
      </nav>
      <Suspense fallback={<div className="text-center mt-20">로딩 중...</div>}>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/search" element={<Search />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
