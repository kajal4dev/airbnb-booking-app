import {Router} from "express";
import signUp from "../controller/auth/signUp.js";
import login from "../controller/auth/login.js";
import refresh from  "../controller/auth/refresh.js";
import {signUpSchema} from "../validations/user/signUp.validation.js";
import { validate } from "../middleware/validate.js";
import signupLimiter from "../middleware/signupLimiter.js";

const router = Router();
router.post("/signUp",signupLimiter,validate(signUpSchema),signUp);
router.post("/login",login);
router.post("/refresh",refresh);

export default router;