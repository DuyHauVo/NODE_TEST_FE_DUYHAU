import { createSelector } from "reselect";

const selectMPItems = (s) => s.mucPhi.items;
const selectPage = (s) => s.mucPhi.page;
const selectLimit = (s) => s.mucPhi.limit;

const selectUiSearch = (s) => s.uiSearch.query ?? "";
const normalize = (s) =>
  (s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace("/[\u0300+\u036f]/g", "")
    .trim();

const selectNormalizedQuery = createSelector([selectUiSearch], normalize);

export const selectMPFilter = createSelector(
  [selectMPItems, selectNormalizedQuery],
  (mucphi, searchMP) => {
    if (!searchMP) return mucphi;

    return mucphi.filter((r) =>
      [r?.mamp, r?.dongia, r?.mota].some((M) =>
        normalize(String(M ?? "")).includes(searchMP)
      )
    );
  }
);

export const selectWithPaginationMp = createSelector(
  [selectMPFilter, selectPage, selectLimit],
  (allMucPhi, page, limit) => {
    const start = (page - 1) * limit;
    return allMucPhi?.slice(start, start + limit);
  }
);

export const selectTotal = createSelector([selectMPItems], (all) => all.length);
export const selectPageCount = createSelector(
  [selectTotal, selectLimit],
  (total, limit) => {
    return Math.max(1, Math.ceil(total / limit));
  }
);
