import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPokemonData = createAsyncThunk("pokemon/fetchPokemonData", async () => {
  const pokemonIds = Array.from({ length: 151 }, (_, i) => i + 1);
  const pokemonData = await Promise.all(
    pokemonIds.map(async (id) => {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();

      const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
      const speciesData = await speciesResponse.json();
      const description =
        speciesData.flavor_text_entries.find((entry) => entry.language.name === "ko")?.flavor_text ||
        "설명이 없습니다.";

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
});

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState: {
    data: [],
    status: "idle",
  },
  reducers: {},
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

export default pokemonSlice.reducer;
