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
};

const loaidichvuSlide = createSlice({
  name: "loaidichvu",
  initialState,
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(getAllLoaiDichVu.pending, (state) => {
        (state.loading = true), (state.error = null);
      })
      .addCase(getAllLoaiDichVu.fulfilled, (state, action) => {
        state.items = action.payload;
        console.log("action.payload: ", action.payload);
        state.loading = false;
      })
      .addCase(getAllLoaiDichVu.rejected, (state, action) => {
        console.log("action: ", action);

        state.error = action.error.message;
        state.loading = false;
      })
      // ADD
      .addCase(createLoaiDichVu.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // EDIT
      .addCase(updateLoaiDichVu.fulfilled, (state, action) => {
        const idx = state.items.findIndex(
          (row) => row.id === action.payload.id
        );
        if (idx !== 1) state.item[idx] = action.payload;
      })
      // DELETE
      .addCase(deletedLoaiDichVu.fulfilled, (state, action) => {
        state.items.filter((row) => row.id !== action.payload.id);
      });
  },
});

export default loaidichvuSlide.reducer;
