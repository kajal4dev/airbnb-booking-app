import Joi from "joi";

export const bookingValidationSchema = Joi.object({
    hotelId: Joi.string()
        .hex()
        .length(24)
        .required(),

    roomId: Joi.string()
        .hex()
        .length(24)
        .required(),

    roomCount:Joi.number()
    .required(),
    
    checkIn: Joi.date().iso().required(),

    checkOut: Joi.date()
        .iso()
        .greater(Joi.ref("checkIn"))
        .required(),

    roomCount: Joi.number()
        .integer()
        .min(1)
        .required(),
    
    paymentId:Joi.string()

});