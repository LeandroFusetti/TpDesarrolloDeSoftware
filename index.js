import { config } from "./config.js";
import express from "express";
import { Server } from "./server.js";
import routes from "./birbnb/routes/routes.js";

import { TipoUsuario } from "./birbnb/models/entities/TipoUsuario.js";
import { Moneda } from "./birbnb/models/entities/Moneda.js";
import { Alojamiento } from "./birbnb/models/entities/Alojamiento.js";

import { ReservationRepository } from "./birbnb/models/repository/reservationRepository.js";	
import { UserRepository } from "./birbnb/models/repository/userRepository.js";
import { AlojamientoRepository } from "./birbnb/models/repository/alojamientoRepository.js";
import { ReservationService } from "./birbnb/services/reservationService.js";
import { ReservationController } from "./birbnb/controllers/ReservationController.js";

const app = express();
const port = config.SERVER_PORT;
const server = new Server(app, port);

const reservationRepo = new ReservationRepository();
const userRepo = new UserRepository();
const alojamientoRepo = new AlojamientoRepository();

const reservationService = new ReservationService(alojamientoRepo, userRepo, reservationRepo);
const reservationController = new ReservationController(reservationService);    

const user1 = {
    nombre: "Usuario 1",
    email: "facundo.bovehernandez@digiventures.la",
    tipo: TipoUsuario.HUESPED
};

const alojamiento1 = new Alojamiento(
    user1, 
    "Alojamiento 1",
    "Descripción del alojamiento 1",
    100,
    Moneda.DOLAR_USA,
    "14:00",
    "10:00",
    "Dirección del alojamiento 1",
    4,
);

alojamientoRepo.save(alojamiento1);
userRepo.save(user1);

server.setController(ReservationController, reservationController);

routes.forEach(r => {
    server.addRoute(r)
});

server.configureHealthCheck();
server.launch();