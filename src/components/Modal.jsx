import React from "react";

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl p-8 relative border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Nút đóng */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition text-2xl"
        >
          &times;
        </button>

        {/* Tiêu đề */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{title}</h2>

        {/* Nội dung */}
        <div className="space-y-4">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
