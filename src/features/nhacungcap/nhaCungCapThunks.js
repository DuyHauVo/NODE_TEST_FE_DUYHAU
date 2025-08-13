import { createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../API_Service";

const URL = "http://localhost:3000/nhacungcap";

export const getAllNhacungcap = createAsyncThunk(
  "nhacungcap/getAll",
  async () => {
    const res = await api.fetchs(URL);
    return res.data;
  }
);

export const createNhacungcap = createAsyncThunk(
  "nhacungcap/create",
  async (data) => {
    const res = await api.created(URL, data);
    return res.data;
  }
);

export const updateNhacungcap = createAsyncThunk(
  "nhacungcap/update",
  async ({ id, data }) => {
    const res = await api.updated(URL, id, data);
    return res.data;
  }
);

export const deleteNhacungcap = createAsyncThunk(
  "nhacungcap/delete",
  async (id) => {
    await api.deleted(URL, id);
    return { message: "Xoá thành công", id };
  }
);
