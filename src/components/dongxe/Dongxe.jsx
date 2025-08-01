import React, { useEffect, useState } from "react";
import Table from "./Table";
import axios from "axios";
import ModalDongxe from "./ModalDongxe";
import { IoAddCircle } from "react-icons/io5";
import ModalXoa from "../ModalXoa";

function Dongxe({ name }) {
  const [openModal, setOpenModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [dongxe, setDongxe] = useState([]);
  const [xe, setXe] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [update, setUpdate] = useState(false);
  const [totalPage, setTotalPage] = useState(1);

  useEffect(() => {
    getAllDongXe();
  }, [update, page, limit, name]);

  const getAllDongXe = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/dongxe/pagination?searchDongxe=${String(
          name
        )}&page=${Number(page)}&limit=${Number(limit)}`
      );
      setDongxe(response.data.data);
      setTotalPage(response.data.totalPages);
    } catch (error) {
      console.error("Lỗi khi lấy danh sách dòng xe:", error);
    }
  };

  const handlesubmit = async (e) => {
    try {
      await axios.post("http://localhost:3000/dongxe", xe);
      setUpdate(!update);
    } catch (error) {}
  };

  const handleDelete = async () => {
    try {
      await axios.delete("http://localhost:3000/dongxe", xe);
      setUpdate(!update);
    } catch (error) {
      console.error("LỖI: ", error);
    }
  };
  return (
    <div>
      <div className="p-5 flex">
        <IoAddCircle
          className="text-3xl "
          onClick={() => {
            setOpenModal(true);
            setXe([]);
          }}
        />
      </div>

      <Table
        dongxe={dongxe}
        setOpenModal={setOpenModal}
        setIsOpen={setIsOpen}
        page={page}
        setPage={setPage}
        limit={limit}
        setLimit={setLimit}
        setXe={setXe}
        totalPage={totalPage}
      />

      <ModalDongxe
        update={update}
        handlesubmit={handlesubmit}
        openModal={openModal}
        setOpenModal={setOpenModal}
        xe={xe}
        setXe={setXe}
      />
      <ModalXoa
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onDelete={handleDelete}
        title="Bạn có chắc muốn xoá dòng xe này?"
      />
    </div>
  );
}

export default Dongxe;
