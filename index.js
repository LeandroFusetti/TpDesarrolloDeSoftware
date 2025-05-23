import { config } from "./config.js";
import express from "express";
import { Server } from "./birbnb/server/server.js";
import { MongoDBClient } from "./birbnb/config/database.js";

// para hardcodear a la BD
import { NotificacionModel } from "./birbnb/models/schemas/notificacionSchema.js";
import { UserModel } from "./birbnb/models/schemas/usuarioSchema.js";

import { TipoUsuario } from "./birbnb/models/entities/TipoUsuario.js";
import { Moneda } from "./birbnb/models/entities/Moneda.js";
import { Alojamiento } from "./birbnb/models/entities/Alojamiento.js";

import { ReservationRepository } from "./birbnb/models/repositories/reservationRepository.js";	
import { UserRepository } from "./birbnb/models/repositories/userRepository.js";
import { AlojamientoRepository } from "./birbnb/models/repositories/alojamientoRepository.js";
import { ReservationService } from "./birbnb/services/reservationService.js";
import { ReservationController } from "./birbnb/controllers/ReservationController.js";

import { NotificacionService } from "./birbnb/services/notificacionService.js";
import { NotificacionController } from "./birbnb/controllers/notificacionController.js";
import { notificacionRepository } from "./birbnb/models/repositories/notificacionRepository.js";

const app = express();
const port = config.SERVER_PORT;
const server = new Server(app, port);

MongoDBClient.connect();

const reservationRepo = new ReservationRepository();
const userRepo = new UserRepository();
const alojamientoRepo = new AlojamientoRepository();

const reservationService = new ReservationService(alojamientoRepo, userRepo, reservationRepo);
const reservationController = new ReservationController(reservationService);    

const notificacionRepo = new notificacionRepository();
const notificacionService = new NotificacionService(notificacionRepo);
const notificacionController = new NotificacionController(notificacionService, notificacionRepo);

server.setController(ReservationController, reservationController);

server.setController(NotificacionController, notificacionController);



/*
routes.forEach(r => {
    server.addRoute(r)
});
*/

/*
await NotificacionModel.create({
  mensaje: "¡Tienes una nueva reserva!",
  usuario: "682fb2c4fabd47296d3d5fb2", // ID válido de usuario
  fechaAlta: new Date(),
  leida: false,
  fechaLeida: null
});
console.log('Notificación insertada'); */

/*
await UserModel.create({
  nombre: "pepe",
  email: "pepe@gmail.com",
  tipoUsuario: "HUESPED"
});
console.log('Usario insertado');*/

server.configureRoutes()
server.configureHealthCheck();
server.launch();
