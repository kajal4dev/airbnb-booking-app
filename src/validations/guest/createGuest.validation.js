import Joi from "joi";

export const createGuestSchema = Joi.object({
    name:Joi.string()
    .trim()
    .required(),

    gender:Joi.string()
    .required()
}).unknown(false);

