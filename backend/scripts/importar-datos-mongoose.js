import mongoose from "mongoose";
import 'dotenv/config';
import fs from "fs";
import { AlojamientoModel } from "../birbnb/models/schemas/alojamientoSchema.js";
import { UserModel } from "../birbnb/models/schemas/usuarioSchema.js";
import { ReservationModel } from "../birbnb/models/schemas/reservationSchema.js";

const uri = 
  (process.env.MONGODB_URI + "/" + process.env.MONGODB_DB_NAME) || 'mongodb://localhost:27017/birbrb';

async function importarDatos() {
  await mongoose.connect(uri);

  // Importar usuarios
  const usuarios = JSON.parse(fs.readFileSync("datos-mongo/birbnb.usuarios.json", "utf-8"));
  await UserModel.deleteMany({});
  await UserModel.insertMany(usuarios);
  console.log("Usuarios importados!");

  // Importar alojamientos
  const alojamientos = JSON.parse(fs.readFileSync("datos-mongo/birbnb.alojamientos.json", "utf-8"));
  await AlojamientoModel.deleteMany({});
  await AlojamientoModel.insertMany(alojamientos);
  console.log("Alojamientos importados!");

  // Importar reservas
  const reservas = JSON.parse(fs.readFileSync("datos-mongo/birbnb.reservas.json", "utf-8"));
  await ReservationModel.deleteMany({});
  await ReservationModel.insertMany(reservas);
  console.log("Reservas importadas!");

  await mongoose.disconnect();
}

importarDatos().catch(err => {
  console.error(err);
  process.exit(1);
});
