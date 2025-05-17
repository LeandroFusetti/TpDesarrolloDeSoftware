import express from "express";

export class Server {
    #app;
    #controllers = {};
    #routes = [];

    constructor(app, port) {
        this.#app = app;
        this.port = port;
        this.#app.use(express.json());
    }

    configureHealthCheck() {
        this.#app.get("/healthcheck", (req, res) => {
            res.status(200).json({ status: "OK" });
        });
    }

    launch() {
        this.#app.listen(this.port, () => {
            console.log("Server running on port " + this.port);
        });
    }

    get app() {
        return this.#app;
    }

    setController(controllerClass, controller) {
        this.#controllers[controllerClass.name] = controller;
    }

    getController(controllerClass) {
        const controller = this.#controllers[controllerClass.name];
        if (!controller) {
            throw new Error("Controller missing for the given route.");
        }
        return controller;
    }

    // Check method
    configureRoutes() {
        this.#routes.foreach(r => {
            this.app.use(r(this.getController.bind(this)))
        })
    }   
    
    addRoute(route) {
        this.#routes.push(route)
    }
}
