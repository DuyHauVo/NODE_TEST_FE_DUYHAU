import { createSlice } from "@reduxjs/toolkit";

const uiSearchSile = createSlice({
  name: "uiSearch",
  initialState: { query: "" },
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload ?? "";
    },
    clearQuery: (state, action) => {
      state.query = "";
    },
  },
});

export const { setQuery, clearQuery } = uiSearchSile.actions;

export default uiSearchSile.reducer;
