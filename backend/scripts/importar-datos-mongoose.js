import mongoose from "mongoose";
import 'dotenv/config';
import fs from "fs";
import { AlojamientoModel } from "../birbnb/models/schemas/alojamientoSchema.js";
import { UserModel } from "../birbnb/models/schemas/usuarioSchema.js";

// Recursivo: convierte { $oid: ... } a string
function fixOids(obj) {
  if (Array.isArray(obj)) {
    return obj.map(fixOids);
  }
  if (obj && typeof obj === "object") {
    if (obj.$oid) return obj.$oid;
    const res = {};
    for (const k in obj) res[k] = fixOids(obj[k]);
    return res;
  }
  return obj;
}

const uri = process.env.MONGODB_URI + "/" + process.env.MONGODB_DB_NAME;

async function importarDatos() {
  await mongoose.connect(uri);

  // Importar usuarios
  const usuariosRaw = JSON.parse(fs.readFileSync("datos-mongo/birbnb.usuarios.json", "utf-8"));
  const usuarios = fixOids(usuariosRaw);
  await UserModel.deleteMany({});
  await UserModel.insertMany(usuarios);
  console.log("Usuarios importados!");

  // Importar alojamientos
  const alojamientosRaw = JSON.parse(fs.readFileSync("datos-mongo/birbnb.alojamientos.json", "utf-8"));
  const alojamientos = fixOids(alojamientosRaw);
  await AlojamientoModel.deleteMany({});
  await AlojamientoModel.insertMany(alojamientos);
  console.log("Alojamientos importados!");

  await mongoose.disconnect();
}

importarDatos().catch(err => {
  console.error(err);
  process.exit(1);
});