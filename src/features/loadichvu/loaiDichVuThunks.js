import * as api from "../API_Service";
import { createAsyncThunk } from "@reduxjs/toolkit";

const URL = "http://localhost:3000/loaidichvu";

export const getAllLoaiDichVu = createAsyncThunk(
  "loaidichvu/getAll",
  async () => {
    const res = await api.fetchs(URL);
    return res.data;
  }
);

export const createLoaiDichVu = createAsyncThunk(
  "loaidichvu/create",
  async (data) => {
    const res = await api.created(URL, data);
    return res.data;
  }
);

export const updateLoaiDichVu = createAsyncThunk(
  "loaidichvu/update",
  async ({ id, data }) => {
    const res = await api.updated(URL, id, data);
    return res.data;
  }
);

export const deletedLoaiDichVu = createAsyncThunk(
  "loaidichvu/delete",
  async (id) => {
    await api.deleted(URL, id);
    return { message: "Xoá thành công", id };
  }
);
