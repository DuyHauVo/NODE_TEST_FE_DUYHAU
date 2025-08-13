import { createSlice } from "@reduxjs/toolkit";
import {
  createLoaiDichVu,
  deletedLoaiDichVu,
  getAllLoaiDichVu,
  updateLoaiDichVu,
} from "./LoaidichvuThunks";

const initialState = {
  items: [],
  loading: false,
  error: null,
  search: "",
  page: 1,
  limit: 5,
};

const loaidichvuSlide = createSlice({
  name: "loaidichvu",
  initialState,
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
      state.page = 0;
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(getAllLoaiDichVu.pending, (state) => {
        (state.loading = true), (state.error = null);
      })
      .addCase(getAllLoaiDichVu.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(getAllLoaiDichVu.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })
      // ADD
      .addCase(createLoaiDichVu.fulfilled, (state, action) => {
        state.items.push(action.payload.data);
      })
      // EDIT
      .addCase(updateLoaiDichVu.fulfilled, (state, action) => {
        const idx = state.items.findIndex(
          (row) => row.maloaidv == action.payload.data.maloaidv
        );
        if (idx !== -1) state.items[idx] = action.payload.data;
      })
      // DELETE
      .addCase(deletedLoaiDichVu.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (row) => row.maloaidv !== action.payload.id
        );
      });
  },
});

export const { setLimit, setPage, setSearch } = loaidichvuSlide.actions;

export default loaidichvuSlide.reducer;
