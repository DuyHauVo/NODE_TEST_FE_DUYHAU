import React, { useState } from "react";
import Modal from "../Modal";

function ModalDongxe({
  update,
  xe,
  setXe,
  handlesubmit,
  openModal,
  setOpenModal,
}) {
  const handleChange = (e) => {
    setXe({ ...xe, [e.target.name]: e.target.value });
  };
  return (
    <Modal
      open={openModal}
      onClose={() => setOpenModal(false)}
      title={`${xe.dongxe ? "🚗 Update Dòng Xe" : "🚗 Add Dòng Xe"}`}
    >
      <form className="space-y-5">
        {/* Dòng xe */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tên dòng xe
          </label>
          <input
            value={xe.dongxe}
            name="dongxe"
            type="text"
            placeholder="Ví dụ: Accent"
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={handleChange}
          />
        </div>

        {/* Hãng xe */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Hãng xe
          </label>
          <input
            value={xe.hangxe}
            name="hangxe"
            type="text"
            placeholder="Ví dụ: Hyundai"
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={handleChange}
          />
        </div>

        {/* Số chỗ ngồi */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Số chỗ ngồi
          </label>
          <input
            value={xe.sochongoi}
            name="sochongoi"
            type="text"
            placeholder="Ví dụ: 5"
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            min={0}
            onChange={handleChange}
          />
        </div>

        {/* Nút hành động */}
        <div className="flex justify-end">
          <button
            onClick={handlesubmit}
            type="submit"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold shadow-md hover:brightness-110 transition"
          >
            💾 Lưu
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ModalDongxe;
