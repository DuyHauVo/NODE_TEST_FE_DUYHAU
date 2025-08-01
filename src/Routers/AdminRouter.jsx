import React, { Component } from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../components/dashboard/Dashboard";
import Nhacungcap from "../components/nhacungcap/Nhacungcap";
import Dongxe from "../components/dongxe/dongxe";
import Loaidichvu from "../components/loaidichvu/Loaidichvu";
import Mucphi from "../components/mucphi/Mucphi";
import Dkcungcap from "../components/dkcungcap/Dkcungcap";
import Login from "../components/login_register.jsx/Login";
import Register from "../components/login_register.jsx/Register";

function AdminRouter({ name, setName }) {
  const elemnet = [
    {
      id: 1,
      path: "/",
      Component: Dashboard,
    },
    {
      id: 2,
      path: "/nhacungcap",
      Component: Nhacungcap,
    },
    {
      id: 3,
      path: "/dongxe",
      Component: Dongxe,
    },
    {
      id: 4,
      path: "/loaidichvu",
      Component: Loaidichvu,
    },
    {
      id: 5,
      path: "/mucphi",
      Component: Mucphi,
    },
    {
      id: 6,
      path: "/dkcungcap",
      Component: Dkcungcap,
    },
    {
      id: 7,
      path: "/login",
      Component: Login,
    },
    {
      id: 8,
      path: "/register",
      Component: Register,
    },
  ];
  return (
    <>
      <Routes>
        {elemnet?.map((e) => (
          <Route
            key={e.id}
            path={e.path}
            element={<e.Component name={name} setName={setName} />}
          />
        ))}
      </Routes>
    </>
  );
}

export default AdminRouter;
