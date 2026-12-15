import express from "express";
const Router = express.Router;
const router =Router();
import {handleStripePaymentWebhook} from "../controller/payment/handleStripePaymentWebhook.js";
import {getPaymentStatus} from "../controller/payment/getPaymentStatus.js";
import {stripePaymentWebhookSchema} from "../validations/payment/stripePaymentWebhook.validation.js";
import { validate } from "../middleware/validate.js";
import authentication from "../middleware/authentication.js";

router.post("/webhook",authentication,validate(stripePaymentWebhookSchema),handleStripePaymentWebhook);
router.get("/status",authentication,getPaymentStatus);

export default router;