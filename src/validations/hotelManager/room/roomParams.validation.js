import Joi from "joi";

export const updateRoomParamsSchema = Joi.object({
    hotelId: Joi.string()
        .hex()
        .length(24)
        .required(),

    roomId: Joi.string()
        .hex()
        .length(24)
        .required()
});