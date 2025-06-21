import './navbar.css';
import { AppBar, Toolbar, Typography, Container, CssBaseline, Box } from "@mui/material";
import HotelIcon from "@mui/icons-material/Hotel";
import NotificacionesButton from "../../components/notificaciones-button/NotificacionesButton";

const Navbar = () => {
  return (
    <div className="layout">
      <CssBaseline />

      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: "primary.main",
          borderBottom: "1px solid #e0e0e0", // estilo divider
        }}
      >
        <Toolbar>
          <Container maxWidth="lg">
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>

              {/* IZQUIERDA: logo + texto */}
              <Box sx={{ display: "flex", alignItems: "center"}}>
                <Box
                  sx={{
                    backgroundImage: 'url(/img/airbnb.png)',
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    width: 30, // ajustá según el logo
                    height: 30,
                    mr: 1.5,
                  }}
                />
                <Typography variant="h5" component="div" sx={{ fontSize: '1.8rem' }}>
                  Birbnb
                </Typography>
              </Box>

              {/* DERECHA: notis */}
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <HotelIcon sx={{ mx: 1.5 }} />
                <NotificacionesButton
                  notificaciones={[
                    { mensaje: "Tienes una nueva reserva", leida: false },
                    { mensaje: "Reserva confirmada", leida: true },
                  ]}
                />
              </Box>
            </Box>
          </Container>
        </Toolbar>
      </AppBar>
    </div>
  );
};

export default Navbar;