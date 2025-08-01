import React, { useEffect, useState } from "react";
import Table from "./Table";
import axios from "axios";
import { Button } from "@mui/material";
import ModalMp from "./ModalMp";
import ModalXoa from "../ModalXoa";

const inter = {
  mamp: "",
  dongia: "",
  mota: "",
};

function Mucphi({ name }) {
  const [listMucphi, setListMucphi] = useState([]);
  const [totalMucphi, setTotalMucphi] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [openDele, setOpenDele] = useState(false);
  const [update, setUpdate] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState("");
  const [mucphi, setMucphi] = useState(inter);
  const [dele, setDele] = useState("");

  useEffect(() => {
    getMucPhiWithPagination();
  }, [update, page, limit, name]);

  const getMucPhiWithPagination = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/mucphi/pagination?page=${parseInt(
          page
        )}&limit=${parseInt(limit)}&searchMucPhi=${String(name)}`
      );
      const allMucphi = await axios.get("http://localhost:3000/mucphi/");

      setTotalMucphi(allMucphi.data);
      setListMucphi(response.data.data);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mucphi._edit) {
        await axios.put(`http://localhost:3000/mucphi/${mucphi.mamp}`, mucphi);
      } else {
        if (totalMucphi.some((e) => e.mamp == mucphi.mamp)) {
          return alert("trùng id");
        }
        await axios.post("http://localhost:3000/mucphi/", mucphi);
      }
      setUpdate(!update);
      setOpenModal(false);
    } catch (error) {
      console.error("LOI: ", error);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/mucphi/${dele}`);
      setUpdate(!update);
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
        listMucphi={listMucphi}
        page={page}
        setPage={setPage}
        limit={limit}
        setLimit={setLimit}
        totalPages={totalPages}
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
