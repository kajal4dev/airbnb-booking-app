import express from "express";
const router = express.Router;
import authentication from "../middleware/authentication.js";
import {authorization} from "../middleware/authorization.js";
import inventory from "../controller/inventory/inventory.controller.js";

// router.get("/",authentication,authorization('admin'),inventory);
export default router;
