//import de l'outil Route(qui gere les route) a partir d'express
import { Router } from "express";
//import des controllers
import { 
    registerController,
    loginController,
    profileController
} from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js"

const router  = Router();

//route pour register
router.post("/register", registerController);
//route pour login
router.post("/login", loginController);
//route pour voir le profil du user
router.get("/profil", authenticate,  profileController);

export default router;