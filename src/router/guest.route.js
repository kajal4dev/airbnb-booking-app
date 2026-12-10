import express from "express";
import {createGuest} from "../controller/guest/createGuest.controller.js";
import {createGuestSchema} from "../validations/guest/createGuest.validation.js";
import {validate} from "../middleware/validate.js";
import authentication from "../middleware/authentication.js";

const router = express.Router();

router.post("/",authentication ,validate(createGuestSchema),createGuest);

export default router;