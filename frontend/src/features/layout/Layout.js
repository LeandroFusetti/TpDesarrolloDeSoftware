import React from "react";
import { Outlet } from "react-router-dom";
import { AppBar, Toolbar, Typography, Container, CssBaseline } from "@mui/material";
import HotelIcon from "@mui/icons-material/Hotel";
import "./Layout.css";
import NotificacionesButton from "../../components/notificaciones-button/NotificacionesButton";

const Layout = () => (
  <div className="layout">
    <CssBaseline />

    <AppBar position="static">
      <Toolbar>

        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Birbnb
        </Typography>

        {/* TODO: boton para ver las reservas 
        <ReservasButton />
        */}
        <HotelIcon sx={{ mx: 1.5 }} /> 

        <NotificacionesButton
            notificaciones={[
              { mensaje: "Tienes una nueva reserva", leida: false },
              { mensaje: "Reserva confirmada", leida: true }
        ]} /*TODO */ 
        />

        {/*<UsuarioMenu />*/}

      </Toolbar>
    </AppBar>

    <Container maxWidth="lg" sx={{ mt: 4, mb: 4, flex: 1 }}>
      <Outlet /> 
    </Container>

    <footer className="app-footer" >
      © {new Date().getFullYear()} Birbnb
    </footer>
    
  </div>
);


export default Layout;