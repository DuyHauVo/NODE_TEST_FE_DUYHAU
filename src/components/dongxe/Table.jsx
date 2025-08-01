import React from "react";

function Table({
  dongxe,
  setOpenModal,
  setIsOpen,
  page,
  setPage,
  limit,
  setLimit,
  setXe,
  totalPage,
}) {
  const limitOptions = [5, 10, 20, 50];

  const handlePages = () => {
    if (page < totalPage) {
      setPage(page + 1);
    }
  };
  return (
    <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200 min-h-[400px] p-4">
      <table className="min-w-full bg-white text-sm text-left text-gray-700">
        <thead className="bg-gradient-to-r from-blue-100 to-blue-200 text-gray-800 font-semibold">
          <tr>
            <th className="px-6 py-3 text-center">#</th>
            <th className="px-6 py-3 text-center">Dòng xe</th>
            <th className="px-6 py-3 text-center">Hãng Xe</th>
            <th className="px-6 py-3 text-center">Số chỗ ngồi</th>
            <th className="px-6 py-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {dongxe?.map((item, index) => (
            <tr
              key={index}
              className="border-t hover:bg-blue-50 transition-colors"
            >
              <td className="px-6 py-3 text-center">
                {(page - 1) * limit + index + 1}
              </td>
              <td className="px-6 py-3 text-center">{item.dongxe}</td>
              <td className="px-6 py-3 text-center">{item.hangxe}</td>
              <td className="px-6 py-3 text-center">{item.sochongoi}</td>
              <td className="px-6 py-3 text-center">
                <button
                  className="text-blue-500 hover:underline mr-3 px-3"
                  onClick={() => {
                    setOpenModal(true);
                    setXe(item);
                  }}
                >
                  Sửa
                </button>
                <button
                  onClick={() => {
                    setIsOpen(true);
                    setXe(item);
                  }}
                  className="text-red-500 hover:underline"
                >
                  Xoá
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-between items-center mt-4">
        {/* Pagination controls */}
        <div className="flex items-center gap-4">
          <button
            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
          >
            Trước
          </button>
          <span className="p-2 bg-slate-500 text-white text-center rounded-md">
            {page}
          </span>
          <button
            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
            onClick={handlePages}
          >
            Tiếp
          </button>
        </div>

        {/* Page size selection */}
        <form>
          <label className="block mb-1 text-sm font-medium text-gray-900">
            Dòng mỗi trang:
          </label>
          <select
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            className="border border-gray-300 text-sm rounded-lg p-2"
          >
            {limitOptions.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </form>
      </div>
    </div>
  );
}

export default Table;
