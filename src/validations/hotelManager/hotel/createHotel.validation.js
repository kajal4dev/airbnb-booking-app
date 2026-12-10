import Joi from "joi";

export const createHotelSchema = Joi.object({
    city:Joi.string()
        .trim().required(),
    
    active:Joi.boolean().required(),
    
    photos:Joi.array()
    .items(Joi.string().trim()).required(),

    aminities:Joi.array()
    .items(Joi.string().trim()),

    contactInfo:Joi.object({
        name:Joi.string()
        .required(),

    completeAddress:Joi.string()
        .required(),

    phoneNumber:Joi.number()
        .required(),

    location:Joi.string()
        .required(),

    email:Joi.string().email()
        .required()
    }).required()
})