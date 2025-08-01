import React, { useEffect, useState } from "react";
import Table from "./Table";
import Button from "@mui/material/Button";
import axios from "axios";
import ModalDkcc from "./ModalDkcc";

function Dkcungcap({ name }) {
  const [listDkcc, setListDkcc] = useState([]);
  const [listNCC, setListNCC] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const [auto, setAuto] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      await getAllDKcc();
      await getAllNhaCC();
    };
    fetchData();
  }, []);
  const getAllNhaCC = async () => {
    try {
      const reponsiveNCC = await axios.get("http://localhost:3000/nhacungcap/");
      setListNCC(reponsiveNCC.data);
    } catch (error) {
      console.error("loi: ", error);
    }
  };

  const getAllDKcc = async () => {
    try {
      const reponsive = await axios.get("http://localhost:3000/dkcungcap/");
      setListDkcc(reponsive.data);
    } catch (error) {
      console.error("loi: ", error);
    }
  };
  return (
    <>
      <div className="flex justify-between mt-2">
        <h1 className="text-2xl pt-2 font-semibold ml-4">
          BẢNG ĐĂNG KÝ CUNG CẤP
        </h1>
        <div className=" mt-2 pr-5" onClick={() => setIsOpen(true)}>
          <Button variant="text">Text</Button>
        </div>
      </div>
      <Table listDkcc={listDkcc} />
      <ModalDkcc isOpen={isOpen} setIsOpen={setIsOpen} listNCC={listNCC} />
    </>
  );
}

export default Dkcungcap;
