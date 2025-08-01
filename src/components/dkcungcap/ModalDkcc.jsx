import React, { useState } from "react";
import Select from "react-select";
function ModalDkcc({ isOpen, setIsOpen, listNCC }) {
  const [selectedOption, setSelectedOption] = useState("");

  const options = listNCC.map((e) => ({
    value: e.id,
    label: e.tennhacc,
  }));

  const customStyles = {
    menu: (provided) => ({
      ...provided,
      maxHeight: "160px",       // 4 dòng ~ 40px/dòng
      overflowY: "auto",        // chỉ scroll bên trong danh sách
    }),
    menuList: (provided) => ({
      ...provided,
      maxHeight: "160px",
    }),
  };
  const handleSave = () => {
    console.log("Bạn đã chọn:", selectedOption);
    setIsOpen(false);
  };

  if (!isOpen) return null;
  console.log(listNCC);
  return (
    <div
      className="fixed inset-0 bg-purple-200/30 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="bg-white rounded-3xl border border-purple-300 shadow-2xl w-full max-w-lg p-6 relative animate-fadeIn scale-95 transition-transform duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Nút đóng */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-4 text-purple-500 hover:text-red-400 text-2xl transition"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        {/* Tiêu đề */}
        <h2 className="text-2xl font-bold text-purple-700 mb-4 flex items-center gap-2">
          <i className="fa-solid fa-sliders"></i> Đăng ký dịch vụ
        </h2>

        {/* Select Option */}
        <section className="mb-4">
          <label
            htmlFor="service-select"
            className="block mb-2 font-medium text-gray-700 text-left"
          >
            <i className="fa-solid fa-list-ul mr-2 text-purple-500"></i>
            Loại dịch vụ
          </label>

          <select
            id="service-select"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            className="w-full border border-purple-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-purple-50 text-gray-700"
          >
            {listNCC.map((e) => (
              <option value={e.id}>{e.tennhacc}</option>
            ))}
          </select>
        </section>

        <Select
          options={options}
          value={options.find((o) => o.value === selectedOption)}
          onChange={(selected) => setSelectedOption(selected.value)}
          styles={customStyles}
          placeholder="-- Chọn nhà cung cấp --"
          className="mb-5"
        />

        {/* Button */}
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 rounded-xl bg-white border border-purple-300 text-purple-600 hover:bg-purple-100 transition"
          >
            <i className="fa-solid fa-xmark mr-1"></i> Hủy
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-purple-500 text-white hover:bg-purple-600 transition"
          >
            <i className="fa-solid fa-check mr-1"></i> Lưu
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalDkcc;
