import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 포켓몬 151마리 데이터 비동기로 가져오기
export const fetchPokemonData = createAsyncThunk(
  "pokemon/fetchPokemonData",
  async () => {
    const pokemonIds = Array.from({ length: 151 }, (_, i) => i + 1);
    const pokemonData = await Promise.all(
      pokemonIds.map(async (id) => {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        const speciesResponse = await fetch(
          `https://pokeapi.co/api/v2/pokemon-species/${id}`
        );
        const speciesData = await speciesResponse.json();
        const description =
          speciesData.flavor_text_entries.find(
            (entry) => entry.language.name === "ko"
          )?.flavor_text || "설명이 없습니다.";

        return {
          id: data.id,
          name: data.name,
          frontImg: data.sprites.front_default,
          backImg: data.sprites.back_default,
          description: description,
        };
      })
    );
    return pokemonData;
  }
);

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState: {
    data: [],
    favorites: [],
    status: "idle",
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const pokemonId = action.payload;
      const index = state.favorites.indexOf(pokemonId);
      if (index === -1) {
        state.favorites.push(pokemonId);
      } else {
        state.favorites.splice(index, 1);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemonData.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPokemonData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchPokemonData.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { toggleFavorite } = pokemonSlice.actions;
export default pokemonSlice.reducer;
