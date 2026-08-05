import { Router } from "express";
import { getDashboard } from "../controllers/dashboard.controllers.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(verifyJwt);

router.route("/").get(getDashboard);

export default router;
