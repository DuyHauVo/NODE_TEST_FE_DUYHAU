import React from "react";
import Panigations from "../Panigations";
import { useDispatch, useSelector } from "react-redux";
import {
  selectPageCount,
  selectWithPaginationMp,
} from "../../features/mucphi/mucPhiSelector";
import { setLimit, setPage } from "../../features/mucphi/mucPhiSide";

function Table({ setDele, setOpenDele, setOpenModal, setMucphi }) {
  const dispath = useDispatch();
  const rows = useSelector(selectWithPaginationMp);
  const totalPages = useSelector(selectPageCount);
  const { page, limit } = useSelector((s) => s.mucPhi);

  const handleEdit = (item) => {
    setMucphi({ ...item, _edit: true });
    setOpenModal(true);
  };

  const handleOnPageChange = (newpage) => {
    dispath(setPage(newpage));
  };
  const handleOnChangeLimit = (newpage) => {
    dispath(setLimit(newpage));
  };
  return (
    <>
      <div className="px-6 pt-2">
        <table className="w-full border-collapse overflow-hidden rounded-xl shadow-md text-sm">
          <thead>
            <tr className="bg-teal-500 text-gray-700">
              <th className="py-3 px-4 text-center font-medium">ID</th>
              <th className="py-3 px-4 text-center font-medium">Mã </th>
              <th className="py-3 px-4 text-center font-medium">Đơn Giá</th>
              <th className="py-3 px-4 text-center font-medium">Mô Tả</th>
              <th className="py-3 px-4 text-center font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows?.map((item, index) => (
              <tr
                className="bg-white hover:bg-teal-100 transition-all duration-200"
                key={item.mamp}
              >
                <td className="py-3 px-4 text-center">
                  {(page - 1) * limit + index + 1}
                </td>
                <td className="py-3 px-4 text-center">{item.mamp}</td>
                <td className="py-3 px-4 text-center">{item.dongia}</td>
                <td className="py-3 px-4 text-center">{item.mota}</td>

                <td className="py-3 px-4 text-center">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition"
                    >
                      <i className="fa-solid fa-pen-to-square"></i>
                      <span>Sửa</span>
                    </button>
                    <button
                      onClick={() => {
                        setDele(item.mamp);
                        setOpenDele(true);
                      }}
                      className="flex items-center gap-1 text-red-500 hover:text-red-700 transition"
                    >
                      <i className="fa-solid fa-trash"></i>
                      <span>Xoá</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Panigations
          totalPages={totalPages}
          page={page}
          handleOnchange={handleOnPageChange}
          limit={limit}
          setLimit={handleOnChangeLimit}
        />
      </div>
    </>
  );
}

export default Table;
