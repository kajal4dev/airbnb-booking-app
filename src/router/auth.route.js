import {Router} from "express";
import signUp from "../controller/auth/signUp.js";
import login from "../controller/auth/login.js";
import refresh from  "../controller/auth/refresh.js";
import {signUpSchema} from "../validations/auth/signUp.validation.js";
import { validate } from "../middleware/validate.js";
import signupLimiter from "../middleware/signupLimiter.js";
import {loginValidationSchema} from "../validations/auth/login.validation.js";
import refreshSchema from "../validations/auth/refresh.validation.js"

const router = Router();
router.post("/signUp",signupLimiter,validate(signUpSchema),signUp);
router.post("/login",validate(loginValidationSchema),login);
router.post("/refresh",validate(refreshSchema),refresh);

export default router;