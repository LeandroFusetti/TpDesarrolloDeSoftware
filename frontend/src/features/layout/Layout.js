import React from "react";
import { Outlet } from "react-router-dom";
import "./Layout.css";

const Layout = () => (
  <div className="layout">
    <header className="app-header">
      <h1>Birbnb</h1>
      {/* agregar barra de usuario, notificaciones, etc */}
    </header>
    <main>
      <Outlet />
    </main>
    <footer className="app-footer">
      <small>© {new Date().getFullYear()} Birbnb</small>
    </footer>
  </div>
);

export default Layout;