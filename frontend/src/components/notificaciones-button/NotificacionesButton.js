

/** ESTO QUEDA EN DESUSO POR AHORA, LUEGO LO PODEMOS INTEGRAR C
 * 
 * CON EL NAVBAR
 */


import React, { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

function NotificacionesButton({ notificaciones = [] }) {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const cantidadNoLeidas = notificaciones.filter(n => !n.leida).length;

  /* ToDo: agregar realmente las notis del usuario*/
  return (
    <>
      <IconButton color="inherit" onClick={handleOpen}>
        <Badge badgeContent={cantidadNoLeidas} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        {notificaciones.length === 0 ? (
          <MenuItem disabled>No hay notificaciones</MenuItem>
        ) : (
          notificaciones.map((notif, idx) => (
            <MenuItem
              key={idx}
              selected={!notif.leida}
              onClick={handleClose}
              sx={{ fontWeight: notif.leida ? "normal" : "bold" }}
            >
              {notif.mensaje}
            </MenuItem>
          ))
        )}
      </Menu>
    </>
  );
}

export default NotificacionesButton;