import { configureStore } from "@reduxjs/toolkit";
import loaidichvuReduce from "../features/loadichvu/LoaidichvuSide";

export const store = configureStore({
  reducer: {
    loaiDichVu: loaidichvuReduce,
  },
});
