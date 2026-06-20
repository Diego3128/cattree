import { Router } from "express";
import { AppHandler } from "./handlers";
import { AuthValidor } from "./config/middlewares/auth-validator.middleware";

export class AppRouter {
    //main controller
    private appHanlder = new AppHandler();

    get routes() {
        // set up object with routes
        const router = Router();

        router.get("/", (req, res) => {
            return res.json("home /")
        });

        router.post(
            "/auth/register",
            AuthValidor.registerValidationRules,
            AuthValidor.checkAuthValidationErrors,
            this.appHanlder.registerNewUser
        );

        router.post(
            "/auth/login",
            AuthValidor.loginValidationRules,
            AuthValidor.checkAuthValidationErrors,
            this.appHanlder.loginUser
        );

        return router;
        // this object is required by the main express app
    }
}
