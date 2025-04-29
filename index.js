import { config } from "./config.js";
import express from "express";
import { Server } from "./server.js";

const app = express();
const port = config.SERVER_PORT;
const server = new Server(app, port);

// Setting dependencies (Dependency injection)
// const productController = new NameClassController();

// Register controller in server
// server.setController(NameClassController, productController);

// server.configureRoutes();
server.configureHealthCheck();
server.launch();