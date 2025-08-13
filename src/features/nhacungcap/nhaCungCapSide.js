import { createSlice } from "@reduxjs/toolkit";
import {
  createNhacungcap,
  deleteNhacungcap,
  getAllNhacungcap,
  updateNhacungcap,
} from "./nhaCungCapThunks";

const initialState = {
  items: [],
  loading: false,
  error: null,
  page: 1,
  limit: 5,
};

const nhaCungCapSlide = createSlice({
  name: "nhacungcap",
  initialState,
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(getAllNhacungcap.pending, (state) => {
        (state.loading = true), (state.error = null);
      })
      .addCase(getAllNhacungcap.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(getAllNhacungcap.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })
      // ADD
      .addCase(createNhacungcap.fulfilled, (state, action) => {
        state.items.push(action.payload.data);
      })
      //   EDIT
      .addCase(updateNhacungcap.fulfilled, (state, action) => {
        const idx = state.items.findIndex(
          (row) => row.id === action.payload.data.id
        );
        if (idx !== -1) state.items[idx] = action.payload.data;
      })
      //   DELETE
      .addCase(deleteNhacungcap.fulfilled, (state, action) => {
        state.items = state.items.filter((row) => row.id !== action.payload.id);
      });
  },
});
export const { setLimit, setPage } = nhaCungCapSlide.actions;

export default nhaCungCapSlide.reducer;
