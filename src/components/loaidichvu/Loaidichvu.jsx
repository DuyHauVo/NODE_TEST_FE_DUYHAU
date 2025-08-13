import axios from "axios";
import React, { useEffect, useState } from "react";
import Table from "./Table";
import ModalLoaidichvu from "./ModalLoaidichvu";
import ModalXoa from "../ModalXoa";
import { useDispatch } from "react-redux";
import {
  createLoaiDichVu,
  deletedLoaiDichVu,
  getAllLoaiDichVu,
  updateLoaiDichVu,
} from "../../features/loadichvu/LoaidichvuThunks";

const inner = {
  maloaidv: "",
  tenloaidv: "",
};
function Loaidichvu({ name }) {
  const [openModal, setOpenModal] = useState(false);
  const [openDele, setOpenDele] = useState(false);
  const [dichvu, setDichVu] = useState(inner);
  const [dele, setDele] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState([]);
  const dispath = useDispatch();

  useEffect(() => {
    dispath(getAllLoaiDichVu());
  }, [dispath]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!dichvu.maloaidv || !dichvu.tenloaidv) {
        alert("Vui lòng nhập đầy đủ mã và tên dịch vụ");
        return;
      }

      if (dichvu._edit) {
        dispath(updateLoaiDichVu({ id: dichvu.maloaidv, data: dichvu }));
      } else {
        dispath(createLoaiDichVu(dichvu));
      }
      setOpenModal(false);
    } catch (error) {
      console.error("LOI: ", error);
    }
  };
  const handleDelete = async () => {
    try {
      dispath(deletedLoaiDichVu(dele));
    } catch (error) {
      console.error("LOI: ", error);
    }
  };

  return (
    <div
      className="mt-1 rounded-t-md "
      style={{
        boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
      }}
    >
      <div className="mr-3 flex justify-between">
        <h1 className="text-2xl p-3 mt-1 ml-3  font-semibold">
          BẢNG THỐNG KÊ DỊCH VỤ
        </h1>
        <input
          type="button"
          value="Thêm Dịch Vụ"
          className="hover:bg-gray-100 p-2 mt-2 rounded-md "
          style={{
            boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
          }}
          onClick={() => {
            setOpenModal(true);
            setDichVu(inner);
          }}
        />
      </div>
      <Table
        setOpenModal={setOpenModal}
        setDichVu={setDichVu}
        setOpenDele={setOpenDele}
        setDele={setDele}
      />
      <ModalLoaidichvu
        openModal={openModal}
        setOpenModal={setOpenModal}
        dichvu={dichvu}
        setDichVu={setDichVu}
        handleSubmit={handleSubmit}
      />
      <ModalXoa
        isOpen={openDele}
        onClose={() => setOpenDele(false)}
        onDelete={handleDelete}
        title="Bạn chắc chắn muốn xoá chứ ?"
      />
    </div>
  );
}

export default Loaidichvu;
