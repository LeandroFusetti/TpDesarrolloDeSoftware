import { config } from "./config.js";
import express from "express";
import { Server } from "./birbnb/server/server.js";
import { MongoDBClient } from "./birbnb/config/database.js";

import { ReservationRepository } from "./birbnb/models/repositories/reservationRepository.js";	
import { UserRepository } from "./birbnb/models/repositories/userRepository.js";
import { ReservationService } from "./birbnb/services/reservationService.js";
import { ReservationController} from "./birbnb/controllers/ReservationController.js";
import { AlojamientoRepository } from "./birbnb/models/repositories/alojamientoRepository.js";
import { AlojamientoController} from "./birbnb/controllers/alojamientoController.js";
import { AlojamientoService } from "./birbnb/services/alojamientoService.js";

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
const alojamientoRepo = new AlojamientoRepository();
const alojamientoService = new AlojamientoService(alojamientoRepo);
const alojamientoController = new AlojamientoController(alojamientoService);



const reservationService = new ReservationService(alojamientoRepo, userRepo, reservationRepo);
const reservationController = new ReservationController(reservationService);    

server.setController(ReservationController, reservationController);
server.setController(AlojamientoController, alojamientoController);


/*
routes.forEach(r => {
    server.addRoute(r)
});
*/


server.configureHealthCheck();
server.configureRoutes();
server.launch();
