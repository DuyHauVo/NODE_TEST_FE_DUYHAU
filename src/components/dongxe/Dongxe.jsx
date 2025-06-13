import React, { useEffect, useState } from "react";
import Table from "./Table";
import axios from "axios";
import ModalDongxe from "./ModalDongxe";
import { IoAddCircle } from "react-icons/io5";

function Dongxe({ name, setName }) {
  const [openModal, setOpenModal] = useState(false);

  const [dongxe, setDongxe] = useState([]);
  const [xe, setXe] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);

  const [update, setUpdate] = useState(false);
  useEffect(() => {
    getAllDongXe();
  }, [update, page, limit]);
  console.log(name);

  const getAllDongXe = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/dongxe?name=${name}&page=${page}&limit=${limit}`
      );
      console.log("FULL response:", response.data); // ✅ dòng này quan trọng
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
        page={page}
        setPage={setPage}
        limit={limit}
        setLimit={setLimit}
        setUpdate={setUpdate}
        update={update}
        xe={xe}
        setXe={setXe}
      />

      <ModalDongxe
        update={update}
        handlesubmit={handlesubmit}
        openModal={openModal}
        setOpenModal={setOpenModal}
        xe={xe}
        setXe={setXe}
      />
    </div>
  );
}

export default Dongxe;
