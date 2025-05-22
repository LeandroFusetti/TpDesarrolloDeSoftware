import { config } from "./config.js";
import express from "express";
import { Server } from "./birbnb/server/server.js";
import { MongoDBClient } from "./birbnb/config/database.js";

import { NotificacionModel } from "./birbnb/models/schemas/notificacionSchema.js";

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

await NotificacionModel.create({
  mensaje: "¡Tienes una nueva reserva!",
  usuario: "664b1f2e2c8b9a001e2e4a7c", // ID válido de usuario
  fechaAlta: new Date(),
  leida: false,
  fechaLeida: null
});
console.log('Notificación insertada');

server.configureRoutes()
server.configureHealthCheck();
server.launch();
