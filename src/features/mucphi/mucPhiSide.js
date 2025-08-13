import { createSlice } from "@reduxjs/toolkit";
import {
  createMucPhi,
  deleteMucPhi,
  getAllMucPhi,
  updateMucPhi,
} from "./mucPhiThunks";

const initialState = {
  items: [],
  loading: false,
  error: null,
  page: 1,
  limit: 5,
};

const mucphiSlide = createSlice({
  name: "mucphi",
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
      //   GET
      .addCase(getAllMucPhi.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllMucPhi.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getAllMucPhi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      //   ADD
      .addCase(createMucPhi.fulfilled, (state, action) => {
        state.items.push(action.payload.data);
      })
      //   EDIT
      .addCase(updateMucPhi.fulfilled, (state, action) => {
        console.log("action: ", action);
        const idx = state.items.findIndex(
          (row) => row.id === action.payload.data.id
        );
        if (idx !== -1) state.items[idx] = action.payload.data;
      })
      //   DELETE
      .addCase(deleteMucPhi.fulfilled, (state, action) => {
        console.log("action: ", action);
        state.items = state.items.filter((r) => r.id !== action.payload.id);
      });
  },
});

export const { setLimit, setPage } = mucphiSlide.actions;
export default mucphiSlide.reducer;
