import dotenv from "dotenv";
dotenv.config();

import express from "express";
import bodyParser from "express";

import { Server } from "./server.js";

const app = express();
const port = process.env.SERVER_PORT;
const server = new Server(app, port);

// Setting dependencies (Dependency injection)
// const productController = new NameClassController();

// Register controller in server
// server.setController(NameClassController, productController);

// server.configureRoutes();
server.configureHealthCheck();
server.launch();