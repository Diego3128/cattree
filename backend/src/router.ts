import { Router } from "express";
import { AppHandler } from "./handlers";
import { AuthValidor } from "./config/middlewares/auth-validator.middleware";
import { Auth } from "./config/middlewares/auth.middleware";
import { UserProfileValidator } from "./config/middlewares/user-profile-validator.middleware";
import { authLimiter } from "./config/middlewares/rateLimiter.middleware";

export class AppRouter {
  //main controller
  private appHandler = new AppHandler();

  get routes() {
    // set up object with routes
    const router = Router();

    router.get("/", (req, res) => {
      return res.json("home /");
    });

    router.post(
      "/auth/register",
      authLimiter,
      AuthValidor.registerValidationRules,
      AuthValidor.checkAuthValidationErrors,
      this.appHandler.registerNewUser,
    );

    router.post(
      "/auth/login",
      authLimiter,
      AuthValidor.loginValidationRules,
      AuthValidor.checkAuthValidationErrors,
      this.appHandler.loginUser,
    );

    router.get("/user", Auth.checkAuthToken, this.appHandler.getUser);

    router.patch(
      "/user",
      Auth.checkAuthToken,
      UserProfileValidator.updateProfileInfoRules,
      UserProfileValidator.checkValidationErrors,
      this.appHandler.updateProfile,
    );

    router.post(
      "/user/image",
      Auth.checkAuthToken,
      this.appHandler.uploadProfilePic,
    );

    //route is not "/:handle" to avoid clashes with similar get routes like "/user"
    router.get("/user-profile/:handle", this.appHandler.getUserByHandle);

    router.post(
      "/check-handle-availability",
      this.appHandler.isHandleAvailable,
    );

    return router;
    // this object is required by the main express app
  }
}
