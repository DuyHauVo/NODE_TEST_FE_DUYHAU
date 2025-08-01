import React, { useEffect, useState } from "react";
import Table from "./Table";
import Button from "@mui/joy/Button";
import axios from "axios";
import ModalNCC from "./ModalNCC";
import ModalXoa from "../ModalXoa";

const inter = {
  id: "",
  tennhacc: "",
  diachi: "",
  sdt: "",
  masothue: "",
};

function Nhacungcap({ name }) {
  const [openModal, setOpenModal] = useState(false);
  const [listNhaCC, setListNhaCC] = useState([]);
  const [update, setUpdate] = useState(false);
  const [nhaCungCap, setNhaCungCap] = useState(inter);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [openDele, setOpenDele] = useState(false);
  const [dele, setDele] = useState("");

  useEffect(() => {
    getAllNhacc();
  }, [update, page, limit, name]);

  const getAllNhacc = async (e) => {
    try {
      const response = await axios.get(
        `http://localhost:3000/nhacungcap/pagination?page=${parseInt(
          page
        )}&limit=${parseInt(limit)}&searchNhaCC=${String(name)}`
      );
      setListNhaCC(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (nhaCungCap._edit && nhaCungCap.id) {
        await axios.put(
          `http://localhost:3000/nhacungcap/${nhaCungCap.id}`,
          nhaCungCap
        );
      } else {
        await axios.post("http://localhost:3000/nhacungcap/", nhaCungCap);
      }
      setOpenModal(false);
      setUpdate(!update);
    } catch (error) {
      console.error("LOI :", error);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/nhacungcap/${dele}`);
      setUpdate(!update);
    } catch (error) {
      console.error("LOI: ", error);
    }
  };

  const handleAdd = () => {
    setNhaCungCap(inter);
    setOpenModal(true);
  };

  return (
    <div className="mt-2">
      <div className="flex justify-between p-2">
        <h1 className="text-2xl font-semibold">BẢNG NHÀ CUNG CẤP</h1>
        <Button variant="outlined" onClick={handleAdd}>
          THÊM
        </Button>
      </div>
      <Table
        listNhaCC={listNhaCC}
        setOpenModal={setOpenModal}
        totalPages={listNhaCC.totalPages}
        page={page}
        setPage={setPage}
        limit={limit}
        setLimit={setLimit}
        setNhaCungCap={setNhaCungCap}
        setDele={setDele}
        setOpenDele={setOpenDele}
      />

      <ModalNCC
        openModal={openModal}
        setOpenModal={setOpenModal}
        nhaCungCap={nhaCungCap}
        setNhaCungCap={setNhaCungCap}
        handleSubmit={handleSubmit}
      />
      <ModalXoa
        isOpen={openDele}
        onClose={() => setOpenDele(false)}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Nhacungcap;
