import React, { useEffect, useState } from "react";
import Table from "./Table";
import axios from "axios";
import { Button } from "@mui/material";
import ModalMp from "./ModalMp";
import ModalXoa from "../ModalXoa";
import { useDispatch } from "react-redux";
import {
  createMucPhi,
  deleteMucPhi,
  getAllMucPhi,
  updateMucPhi,
} from "../../features/mucphi/mucPhiThunks";

const inter = {
  mamp: "",
  dongia: "",
  mota: "",
};

function Mucphi() {
  const [openModal, setOpenModal] = useState(false);
  const [openDele, setOpenDele] = useState(false);
  const [mucphi, setMucphi] = useState(inter);
  const [dele, setDele] = useState("");

  const dispath = useDispatch();

  useEffect(() => {
    dispath(getAllMucPhi());
  }, [dispath]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mucphi._edit) {
        dispath(updateMucPhi({ id: mucphi.mamp, data: mucphi }));
      } else {
        dispath(createMucPhi(mucphi));
      }
      setOpenModal(false);
    } catch (error) {
      console.error("LOI: ", error);
    }
  };

  const handleDelete = async () => {
    try {
      dispath(deleteMucPhi(dele));
    } catch (error) {
      console.error("LOI: ", error);
    }
  };

  const handleAdd = () => {
    setOpenModal(true);
    setMucphi(inter);
  };

  return (
    <>
      <div className="flex justify-between mt-10 px-2">
        <h1 className="font-semibold text-2xl pl-6">BẢNG MỨC PHÍ</h1>
        <Button variant="outlined" onClick={handleAdd}>
          THÊM
        </Button>
      </div>
      <Table
        setDele={setDele}
        setOpenDele={setOpenDele}
        setOpenModal={setOpenModal}
        setMucphi={setMucphi}
      />
      <ModalMp
        openModal={openModal}
        setOpenModal={setOpenModal}
        setMucphi={setMucphi}
        mucphi={mucphi}
        handleSubmit={handleSubmit}
      />
      <ModalXoa
        isOpen={openDele}
        onClose={() => setOpenDele(false)}
        onDelete={handleDelete}
      />
    </>
  );
}

export default Mucphi;
