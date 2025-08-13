import { createSelector } from "reselect";

const selectNhaCC = (state) => state.nhaCungCap.items;
const selectPage = (state) => state.nhaCungCap.page;
const selectLimit = (state) => state.nhaCungCap.limit;

const selectNhaCCsearch = (state) => state.uiSearch.query ?? "";
const normalize = (s) =>
  (s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace("/[\u0300+\u036f]/g", "")
    .trim();

const selectNormalizedQuery = createSelector([selectNhaCCsearch], normalize);

export const selectNCCFiltered = createSelector(
  [selectNhaCC, selectNormalizedQuery],
  (nhaCungCap, searchNCC) => {
    if (!searchNCC) return nhaCungCap;

    return nhaCungCap.filter((row) =>
      [row?.tennhacc, row?.diachi, row?.masothue, row?.sdt].some((T) =>
        normalize(String(T ?? "")).includes(searchNCC)
      )
    );
  }
);

export const selectNCCPaginated = createSelector(
  [selectNCCFiltered, selectPage, selectLimit],
  (all, page, limit) => {
    const start = (page - 1) * limit;
    return all.slice(start, start + limit);
  }
);

export const seleselectNCCTotal = createSelector(
  [selectNhaCC],
  (all) => all.length
);

export const selectNCCPageCount = createSelector(
  [seleselectNCCTotal, selectLimit],
  (total, limit) => Math.max(1, Math.ceil(total / limit))
);
