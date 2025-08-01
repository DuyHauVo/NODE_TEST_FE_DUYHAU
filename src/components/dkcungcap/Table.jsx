import React from "react";
import { Pencil, Trash } from "lucide-react";

function Table({ listDkcc }) {
  return (
    <div>
      <table className="w-full bg-white rounded-xl overflow-hidden shadow-xl text-center">
        <thead className="bg-gray-200 text-gray-700 text-sm uppercase">
          <tr>
            <th className="py-4 px-6">STT</th>
            <th className="py-4 px-6">Mã DKCC</th>
            <th className="py-4 px-6">Mã NhàCC</th>
            <th className="py-4 px-6">Mã LoaiDV</th>
            <th className="py-4 px-6">Mã Mức Phí</th>

            <th className="py-4 px-6">Dòng Xe</th>
            <th className="py-4 px-6">Start</th>
            <th className="py-4 px-6">Finish</th>
            <th className="py-4 px-6">Quanlity</th>
            <th className="py-4 px-6">Action</th>
          </tr>
        </thead>
        <tbody className="text-gray-800 text-sm">
          {listDkcc?.map((item, index) => (
            <tr className="hover:bg-gray-100 transition">
              <td className="py-4 px-6">{index + 1}</td>
              <td className="py-4 px-6">{item.madkcc}</td>
              <td className="py-4 px-6">{item.manhacc}</td>
              <td className="py-4 px-6">{item.maloaidv}</td>
              <td className="py-4 px-6">{item.mamp}</td>
              <td className="py-4 px-6">{item.dongxe}</td>
              <td className="py-4 px-6">
                {new Date(item.ngaybatdaucc).toLocaleDateString()}
              </td>
              <td className="py-4 px-6">
                {new Date(item.ngaybatdaucc).toLocaleDateString()}
              </td>
              <td className="py-4 px-6">{item.soluongxedk}</td>
              <td className="py-4 px-6">
                <div className="flex justify-center gap-4">
                  <button className="text-blue-600 hover:text-blue-800">
                    <i className="fa-solid fa-pen-to-square text-lg"></i>
                  </button>
                  <button className="text-red-600 hover:text-red-800">
                    <i className="fa-solid fa-trash text-lg"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
