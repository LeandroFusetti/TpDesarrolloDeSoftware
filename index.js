import { config } from "./config.js";
import express from "express";
import { Server } from "./birbnb/server/server.js";
import { MongoDBClient } from "./birbnb/config/database.js";


import { ReservationController } from "./birbnb/controllers/reservationController.js";
import { ReservationService } from "./birbnb/services/reservationService.js";
import { ReservationRepository } from "./birbnb/models/repositories/reservationRepository.js";	

import { UserController } from "./birbnb/controllers/userController.js";
import { UsuarioService } from "./birbnb/services/usuarioService.js";
import { UserRepository } from "./birbnb/models/repositories/userRepository.js";

import { AlojamientoRepository } from "./birbnb/models/repositories/alojamientoRepository.js";
import { AlojamientoController} from "./birbnb/controllers/alojamientoController.js";
import { AlojamientoService } from "./birbnb/services/alojamientoService.js";

import { NotificacionService } from "./birbnb/services/notificacionService.js";
import { NotificacionController } from "./birbnb/controllers/notificacionController.js";
import { notificacionRepository } from "./birbnb/models/repositories/notificacionRepository.js";

import swaggerUi from 'swagger-ui-express';
import fs from 'fs';



const app = express();
const port = config.SERVER_PORT;
const server = new Server(app, port);

MongoDBClient.connect();

// Leé el archivo JSON
const swaggerDocument = JSON.parse(fs.readFileSync('./swagger.json', 'utf8'));

// Montá Swagger en /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
const reservationRepo = new ReservationRepository();

const userRepo = new UserRepository();
const reservationRepo = new ReservationRepository();
const notificacionRepo = new notificacionRepository();
const alojamientoRepo = new AlojamientoRepository();
const alojamientoService = new AlojamientoService(alojamientoRepo);
const alojamientoController = new AlojamientoController(alojamientoService);



const userService = new UsuarioService(userRepo, reservationRepo);
const alojamientoService = new AlojamientoService(alojamientoRepo,userRepo,reservationRepo);
const notificacionService = new NotificacionService(notificacionRepo);
const reservationService = new ReservationService(alojamientoRepo, userRepo, reservationRepo);

const userController = new UserController(userService);   
const notificacionController = new NotificacionController(notificacionService, notificacionRepo);
const reservationController = new ReservationController(reservationService);   
const alojamientoController = new AlojamientoController(alojamientoService);

server.setController(ReservationController, reservationController);
server.setController(UserController, userController);
server.setController(AlojamientoController, alojamientoController);
server.setController(NotificacionController, notificacionController);

server.configureRoutes()
server.configureHealthCheck();
server.launch();
