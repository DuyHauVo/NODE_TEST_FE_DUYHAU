import axios from "axios";
import * as api from "../API_Service";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllLoaiDichVu = createAsyncThunk(async () => {
  const res = await axios.get("http://localhost:3000/loaidichvu");
  console.log(res);
  return res.data;
});

export const createLoaiDichVu = createAsyncThunk(async (data) => {
  const res = await api.created("loaidichvu", data);
  return res.data;
});

export const updateLoaiDichVu = createAsyncThunk(async (id, data) => {
  const res = await api.updated("loaidichvu", id, data);
  return res.data;
});

export const deletedLoaiDichVu = createAsyncThunk(async (id) => {
  const res = await api.deleted("loaidichvu", id);
  return success("xoá thành công", id);
});
