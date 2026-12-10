import Joi from "joi";

export const addGuestToTheBookingSchema = Joi.object({
    guestId : Joi.string()
    .hex()
    .length(24)
    .required()
});