import Joi from "joi";

export const stripePaymentWebhookSchema = Joi.object({
    bookingId : Joi.string()
    .length(24)
    .hex()
    .required(),

    paymentStatus: Joi.string()
    .valid("confirm","pending","cancel")
    .required(),

    paymentId:Joi.string()
    .required(),

});