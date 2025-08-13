import React, { useEffect, useState } from "react";
import Panigations from "../Panigations";
import DotLoader from "react-spinners/DotLoader";
import { useDispatch, useSelector } from "react-redux";
import {
  selectNCCPageCount,
  selectNCCPaginated,
} from "../../features/nhacungcap/nhaCungCapSelector";
import { setLimit, setPage } from "../../features/nhacungcap/nhaCungCapSide";

function Table({ setOpenModal, setNhaCungCap, setDele, setOpenDele }) {
  const dispatch = useDispatch();

  const rows = useSelector(selectNCCPaginated);
  const pageCount = useSelector(selectNCCPageCount);

  const { loading, page, limit } = useSelector((s) => s.nhaCungCap);

  const handleEdit = (NCC) => {
    setNhaCungCap({ ...NCC, _edit: true });
    setOpenModal(true);
  };
  const handleOnPageChange = (newpage) => {
    dispatch(setPage(newpage));
  };
  const handleOnchangeLimit = (newpage) => {
    dispatch(setLimit(newpage));
  };

  return (
    <>
      <div>
        <div
          className={`min-w-full rounded-2xl overflow-hidden shadow-xl border border-gray-300 text-sm ${
            limit === 5 ? "" : "overflow-y-auto h-[450px]"
          }`}
        >
          <table className="w-full">
            <thead className="bg-gradient-to-r from-green-700 to-lime-500 text-white uppercase font-semibold tracking-wide">
              <tr>
                <th className="px-4 py-3 text-center">#</th>
                <th className="px-4 py-3 text-center">Mã NCC</th>
                <th className="px-4 py-3 text-center">Tên NCC</th>
                <th className="px-4 py-3 text-center">Địa Chỉ</th>
                <th className="px-4 py-3 text-center">SĐT</th>
                <th className="px-4 py-3 text-center">Mã Số Thuế</th>
                <th className="px-4 py-3 text-center">Thao Tác</th>
              </tr>
            </thead>

            <tbody className="bg-white text-gray-800 divide-y divide-gray-100 text-center">
              {loading ? (
                // ✅ Loader phải là <tr><td>
                <tr>
                  <td colSpan={7} className="px-4 py-10">
                    <div className="flex justify-center items-center">
                      <DotLoader color="#36d7b7" size={50} />
                      <span className="ml-3 text-gray-600">Đang tải...</span>
                    </div>
                  </td>
                </tr>
              ) : rows && rows.length > 0 ? (
                rows.map((NCC, index) => (
                  <tr className="hover:bg-lime-50 transition-all" key={NCC.id}>
                    <td className="px-4 py-3 font-bold text-gray-700">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="px-4 py-3 font-medium">{NCC.id}</td>
                    <td className="px-4 py-3">{NCC.tennhacc}</td>
                    <td className="px-4 py-3">{NCC.diachi}</td>
                    <td className="px-4 py-3">{NCC.sdt}</td>
                    <td className="px-4 py-3">{NCC.masothue}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(NCC)}
                          className="px-3 py-1.5 bg-lime-100 text-green-700 rounded-full font-medium hover:bg-green-600 hover:text-white transition"
                        >
                          <i className="fas fa-edit mr-1" />
                          Sửa
                        </button>
                        <button
                          onClick={() => {
                            setDele(NCC.id);
                            setOpenDele(true);
                          }}
                          className="px-3 py-1.5 bg-red-100 text-red-600 rounded-full font-medium hover:bg-red-600 hover:text-white transition"
                        >
                          <i className="fas fa-trash-alt mr-1" />
                          Xoá
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-10">
                    <div className="flex justify-center items-center">
                      <DotLoader color="#36d7b7" size={50} />
                      <span className="ml-3 text-gray-600">Đang tải...</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Panigations
          totalPages={pageCount}
          page={page}
          handleOnchange={handleOnPageChange}
          limit={limit}
          setLimit={handleOnchangeLimit}
        />
      </div>
    </>
  );
}

export default Table;
