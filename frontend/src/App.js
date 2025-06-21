import './App.css';
import { AppRoutes } from './AppRoutes';
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { AlojamientosProvider } from './context/AlojamientosProvider';

// Puedes personalizar el theme aquí
const theme = createTheme({
  palette: {
    primary: {
      main: "#fff", // blanco MUI
      contrastText: "#1976d2", // opcional: texto azul sobre blanco
    },
    secondary: {
      main: "#ff4081",
    },
    background: {
      default: "#f8f9fa",
    },
  },
  typography: {
    h1: {
      fontSize: "2rem",
      fontWeight: 700,
    },
  },
});

function App() {

  //getAlojamientos({precioMax: 1500, caractEspecial: "PISCINA,ESTACIONAMIENTO"}, 1, 8);
  
  return (
    <ThemeProvider theme={theme}>
      <AlojamientosProvider>
        <AppRoutes/>
      </AlojamientosProvider>
    </ThemeProvider>
  );
}

export default App;
