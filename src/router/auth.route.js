import {Router} from "express";
import signUp from "../controller/auth/signUp.js";
import login from "../controller/auth/login.js";
import refresh from  "../controller/auth/refresh.js";

const router = Router();
router.post("/signUp",signUp);
router.post("/login",login);
router.post("/refresh",refresh);

export default router;