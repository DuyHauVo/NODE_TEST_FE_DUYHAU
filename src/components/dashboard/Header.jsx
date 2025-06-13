import React from "react";
import { Link } from "react-router-dom";
import { menu } from "../../Utills/contant";

function Header({ name, setName }) {
  return (
    <header className="bg-white shadow-md p-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
      <div className="text-xl font-bold">Quản lý nhà cung cấp</div>

      <input
        type="search"
        placeholder="Tìm kiếm..."
        className="p-2 border border-gray-300 rounded-md w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        onChange={(e) => setName(e.target.value)}
      />

      <nav className="space-x-4">
        {menu.map((item) => (
          <Link to={item.path} className="text-gray-700 hover:text-blue-500">
            {item.title}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Header;
