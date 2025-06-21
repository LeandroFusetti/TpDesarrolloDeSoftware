import React from "react";
import { Outlet } from "react-router-dom";
import { AppBar, Toolbar, Typography, Container, CssBaseline } from "@mui/material";
import HotelIcon from "@mui/icons-material/Hotel";
import "./Layout.css";
import Header from "../../components/header/header";
import Navbar from "../../components/navbar/navbar";
import NotificacionesButton from "../../components/notificaciones-button/NotificacionesButton";

const Layout = () => (
  <>
    <Header></Header>
    <Navbar></Navbar>

    <Container maxWidth="lg" sx={{ flex: 1 }}>
      <Outlet /> 
    </Container>

    <footer className="app-footer" >
      © {new Date().getFullYear()} Birbnb
    </footer>
    
  </>
);


export default Layout;