import { Router } from "express";
import {
  getMe,
  loginUser,
  logoutUser,
  signupUser,
} from "../controllers/auth.controllers.js";
import validate from "../middlewares/validator.middleware.js";
import {
  loginValidator,
  signupValidator,
} from "../validators/signin.validators.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/signin").post(signupValidator, validate, signupUser);

router.route("/login").post(loginValidator, validate, loginUser);

// secured route
router.route("/logout").post(verifyJwt, logoutUser);

router.route("/me").get(verifyJwt, getMe);

export default router;
