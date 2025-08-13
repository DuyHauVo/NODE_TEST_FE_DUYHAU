import React, { useEffect, useState } from "react";
import Table from "./Table";
import Button from "@mui/joy/Button";
import axios from "axios";
import ModalNCC from "./ModalNCC";
import ModalXoa from "../ModalXoa";
import DotLoader from "react-spinners/DotLoader";
import {
  createNhacungcap,
  deleteNhacungcap,
  getAllNhacungcap,
  updateNhacungcap,
} from "../../features/nhacungcap/nhaCungCapThunks";
import { useDispatch, useSelector } from "react-redux";

const inter = {
  id: "",
  tennhacc: "",
  diachi: "",
  sdt: "",
  masothue: "",
};

function Nhacungcap({ name }) {
  const [openModal, setOpenModal] = useState(false);
  const [nhaCungCap, setNhaCungCap] = useState(inter);
  const [openDele, setOpenDele] = useState(false);
  const [dele, setDele] = useState("");

  const dispath = useDispatch();
  useEffect(() => {
    dispath(getAllNhacungcap());
  }, [dispath]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (nhaCungCap._edit && nhaCungCap.id) {
        dispath(updateNhacungcap({ id: nhaCungCap.id, data: nhaCungCap }));
      } else {
        dispath(createNhacungcap(nhaCungCap));
      }
      setOpenModal(false);
    } catch (error) {
      console.error("LOI :", error);
    }
  };

  const handleDelete = async () => {
    try {
      dispath(deleteNhacungcap(dele));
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
        setOpenModal={setOpenModal}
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
