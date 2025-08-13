import { createSelector } from "reselect";

const selectLoaiDV = (state) => state.loaiDichVu.items;
const selectPage = (state) => state.loaiDichVu.page;
const selectLimit = (state) => state.loaiDichVu.limit;
const selectLoaiDVsearch = (state) => state.uiSearch.query ?? "";

const normalize = (s) =>
  (s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace("/[\u0300+\u036f]/g", "")
    .trim();

const selectNormalizedQuery = createSelector([selectLoaiDVsearch], normalize);

export const selectLoaiDVfilter = createSelector(
  [selectLoaiDV, selectNormalizedQuery],
  (loaiDichVu, search) => {
    return loaiDichVu.filter((row) =>
      row.tenloaidv.toLowerCase().includes(search.toLowerCase())
    );
  }
);
export const paginationLoaiDichVu = createSelector(
  [selectLoaiDVfilter, selectPage, selectLimit],
  (allLoaiDichVu, page, limit) => {
    const start = (page - 1) * limit;
    return allLoaiDichVu.slice(start, start + limit);
  }
);
export const selectLoaiDVTotal = createSelector(
  [selectLoaiDV],
  (all) => all.length
);
export const selectLoaiDVPageCount = createSelector(
  [selectLoaiDVTotal, selectLimit],
  (total, limit) => Math.max(1, Math.ceil(total / limit))
);
