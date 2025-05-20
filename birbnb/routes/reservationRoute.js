import express from "express";
import { ReservationController } from "../controllers/reservationController.js"; // Con la minus tmb corre.

/**
 * @param {express.Request} req
 * @param {express.Response} res
 */

export default function reservationRoute(getController) {
    const router = express.Router()

    router.post("/reservation", (req, res, next) => {
        try {
            getController(ReservationController).createReservation(req, res)
        } catch (e) {
            next (e)
        }
    })

    router.use(productsErrorHandler)

    return router
}
