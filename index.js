import { config } from "./config.js";
import express from "express";
import { Server } from "./birbnb/server/server.js";
import { MongoDBClient } from "./birbnb/config/database.js";

import { TipoUsuario } from "./birbnb/models/entities/TipoUsuario.js";
import { Moneda } from "./birbnb/models/entities/Moneda.js";
import { Alojamiento } from "./birbnb/models/entities/Alojamiento.js";

import { ReservationRepository } from "./birbnb/models/repositories/reservationRepository.js";	
import { UserRepository } from "./birbnb/models/repositories/userRepository.js";
import { AlojamientoRepository } from "./birbnb/models/repositories/alojamientoRepository.js";
import { ReservationService } from "./birbnb/services/reservationService.js";
import { ReservationController } from "./birbnb/controllers/reservationController.js";
import { UserController } from "./birbnb/controllers/userController.js";
import { UsuarioService } from "./birbnb/services/usuarioService.js";
import { AlojamientoController } from "./birbnb/controllers/alojamientoController.js";
import { AlojamientoService } from "./birbnb/services/alojamientoService.js";

const app = express();
const port = config.SERVER_PORT;
const server = new Server(app, port);

MongoDBClient.connect();

const reservationRepo = new ReservationRepository();
const userRepo = new UserRepository();
const alojamientoRepo = new AlojamientoRepository();


const reservationService = new ReservationService(alojamientoRepo, userRepo, reservationRepo);
const reservationController = new ReservationController(reservationService);   
 
const alojamientoService= new AlojamientoService(alojamientoRepo,userRepo,reservationRepo)
const alojamientoController= new AlojamientoController(alojamientoService)


const userService = new UsuarioService( userRepo, reservationRepo);
const userController = new UserController(userService);    


server.setController(AlojamientoController, alojamientoController);

server.setController(ReservationController, reservationController);
server.setController(UserController, userController);

/*
routes.forEach(r => {
    server.addRoute(r)
});
*/

server.configureRoutes()
server.configureHealthCheck();
server.launch();
