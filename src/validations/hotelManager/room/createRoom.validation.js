import Joi from "joi";

export const createRoomSchema = Joi.object({
     photos: Joi.array()
     .items(Joi.string().trim()).default([]),

    aminities:Joi.array()
    .items(Joi.string().trim()).default([]),

    type:Joi.string()
    .required(),

    capacity:Joi.number()
    .required(),

    basePrice:Joi.number()
    .required(),

    totalCount:Joi.number()
    .required(),  
}).required().unknown(false);