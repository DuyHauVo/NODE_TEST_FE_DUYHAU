import { configureStore } from "@reduxjs/toolkit";
import loaidichvuReduce from "../features/loadichvu/LoaidichvuSide";
import nhaCungCapReduce from "../features/nhacungcap/nhaCungCapSide";
import uiSearchReduce from "../features/uiSearch";
import mucPhiReduce from "../features/mucphi/mucPhiSide";

export const store = configureStore({
  reducer: {
    uiSearch: uiSearchReduce,
    loaiDichVu: loaidichvuReduce,
    nhaCungCap: nhaCungCapReduce,
    mucPhi: mucPhiReduce,
  },
});
