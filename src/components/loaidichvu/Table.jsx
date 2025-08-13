import React, { useEffect } from "react";
import Panigations from "../Panigations";
import { useDispatch, useSelector } from "react-redux";
import { getAllLoaiDichVu } from "../../features/loadichvu/LoaidichvuThunks";
import {
  paginationLoaiDichVu,
  selectLoaiDVfilter,
} from "../../features/loadichvu/loaiDichVuSelector";
import { setLimit, setPage } from "../../features/loadichvu/LoaidichvuSide";

function Table({  setOpenModal, setDichVu, setOpenDele, setDele }) {
  const loaiDichVu = useSelector(paginationLoaiDichVu);
  const page = useSelector((state) => state.loaiDichVu.page);
  const limit = useSelector((state) => state.loaiDichVu.limit);
  const totalItem = useSelector(selectLoaiDVfilter);
  const dispatch = useDispatch();

  const handleEdit = (row) => {
    setDichVu({ ...row, _edit: true });
    setOpenModal(true);
  };

  const handleOnchange = (newpage) => {
    dispatch(setPage(newpage));
  };

  const handleOnchanggeLimit = (newpage) => {
    dispatch(setLimit(newpage));
  };
  return (
    <div className="overflow-y-auto h-[450px] rounded-b-2xlxl shadow-lg border border-gray-200 mt-2">
      <table className="min-w-full bg-white text-sm text-left text-gray-700">
        <thead className="bg-gradient-to-r from-indigo-200 to-indigo-400 text-gray-900 font-bold">
          <tr>
            <th className="px-6 py-3 text-center">#</th>
            <th className="px-6 py-3 text-center">Mã</th>
            <th className="px-6 py-3 text-center">Tên Dịch Vụ</th>
            <th className="px-6 py-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {loaiDichVu?.map((row, index) => (
            <tr
              key={row._id || row.maloaidv || index}
              className="hover:bg-indigo-50 transition duration-200"
            >
              <td className="px-6 py-3 text-center">
                {(page - 1) * limit + index + 1}
              </td>
              <td className="px-6 py-3 text-center">{row.maloaidv}</td>
              <td className="px-6 py-3 text-center">{row.tenloaidv}</td>
              <td className="px-6 py-3 flex gap-2.5 justify-center">
                <button
                  onClick={() => handleEdit(row)}
                  className="group w-11 h-11 rounded-full flex items-center justify-center
    bg-[#e0f2fe] text-[#3b82f6]
    hover:bg-[#3b82f6] hover:text-white
    transition-all duration-300 shadow"
                >
                  <i className="fas fa-pen transform transition-transform duration-300 "></i>
                </button>

                <button
                  onClick={() => {
                    setOpenDele(true);
                    setDele(row.maloaidv);
                  }}
                  className="group w-11 h-11 rounded-full flex items-center justify-center
    bg-[#fee2e2] text-[#ef4444]
    hover:bg-[#ef4444] hover:text-white
    transition-all duration-300 shadow"
                >
                  <i className="fas fa-trash transform transition-transform duration-300 "></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Panigations
        totalPages={Math.ceil(totalItem.length / limit)}
        page={page}
        handleOnchange={handleOnchange}
        limit={limit}
        setLimit={handleOnchanggeLimit}
      />
    </div>
  );
}

export default Table;
