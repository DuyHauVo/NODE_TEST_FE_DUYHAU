import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { menu } from "../Utills/contant";
import AdminRouter from "../Routers/AdminRouter";
import { useDispatch, useSelector } from "react-redux";
import { setQuery } from "../features/uiSearch";

function Header() {
  const dispatch = useDispatch();
  const query = useSelector((s) => s.uiSearch.query);

  return (
    <>
      <header className="bg-white shadow-md px-4 pt-2 pb-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div className="text-xl font-bold">Quản lý nhà cung cấp</div>

        <input
          type="search"
          placeholder="Tìm kiếm..."
          className="p-2 border border-gray-300 rounded-md w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={query} 
          onChange={(e) => dispatch(setQuery(e.target.value))}
        />

        <nav className="space-x-4">
          {menu.map((item, index) => (
            <Link
              key={item.id}
              to={item.path}
              className="text-gray-700 hover:text-blue-500"
            >
              {item.title}
            </Link>
          ))}
          <Link
            to={"/login"}
            className="hover:text-blue-400 pr-5 text-center px-5"
          >
            <i className="fa-solid fa-right-from-bracket text-xl "></i>
          </Link>
        </nav>
      </header>
      <div className="px-5">
        <AdminRouter />
      </div>
    </>
  );
}

export default Header;
