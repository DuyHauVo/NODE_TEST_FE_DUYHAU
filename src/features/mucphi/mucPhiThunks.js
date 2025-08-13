import { createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../API_Service";

const URL = "http://localhost:3000/mucphi";

export const getAllMucPhi = createAsyncThunk("mucphi/getAll", async () => {
  const res = await api.fetchs(URL);
  return res.data;
});

export const createMucPhi = createAsyncThunk("mucphi/create", async (data) => {
  const res = await api.created(URL, data);
  return res.data;
});

export const updateMucPhi = createAsyncThunk(
  "mucphi/update",
  async ({ id, data }) => {
    const res = await api.updated(URL, id, data);
    return res.data;
  }
);

export const deleteMucPhi = createAsyncThunk("mucphi/delete", async (id) => {
  await api.deleted(URL, id);
  return { message: "Xoá thành công", id };
});
