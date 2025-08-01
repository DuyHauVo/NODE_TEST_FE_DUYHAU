import React from "react";

function ModalXoa({
  isOpen,
  onClose,
  onDelete,
  title = "Bạn chắc chắn muốn xoá chứ ?",
}) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-400/5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="bg-white rounded-full shadow-lg w-90">
        <button
          onClick={() => {
            onDelete();
            onClose();
          }}
          className="px-4 bg-red-300 text-amber-700 rounded-full  w-full hover:bg-red-500 hover:cursor-pointer hover:text-black hover:shadow-[0_0_150px_red] transition duration-300"
        >
          <h2 className="text-lg font-semibold p-3 ">{title}</h2>
        </button>
      </div>
    </div>
  );
}

export default ModalXoa;
