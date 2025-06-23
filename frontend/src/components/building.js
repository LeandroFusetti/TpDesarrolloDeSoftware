import React from "react";

const Building = () => (
  <div style = {{
    minHeight: "60vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Inter, sans-serif"
  }}>
    <span style={{ fontSize: 64, marginBottom: 24 }}>🚧</span>
    <h1 style={{ fontSize: 32, marginBottom: 12 }}>Página en construcción</h1>
    <p>Estamos trabajando para traerte esta sección pronto.</p>
  </div>
);

export default Building;