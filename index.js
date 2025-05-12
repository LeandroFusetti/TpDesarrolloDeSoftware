import { config } from "./config.js";
import express from "express";
import { Server } from "./server.js";
import routes from "./birbnb/routes/routes.js";

const app = express();
const port = config.SERVER_PORT;
const server = new Server(app, port);

// Setting dependencies (Dependency injection)
// const productController = new NameClassController();

// Register controller in server
// server.setController(NameClassController, productController);

routes.forEach(r => {
    server.addRoute(r)
});

server.configureHealthCheck();
server.launch();