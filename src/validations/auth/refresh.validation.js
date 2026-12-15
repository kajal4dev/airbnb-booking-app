import Joi from "joi";

const refreshSchema = Joi.object({
refreshToken : Joi.string()
    .trim()
    .required()
    .messages({
        "string.empty": "refresh token is required",
        "string.base":"refresh token must be string",
        "any.required":"Refresh token is required"
    })
});
export default refreshSchema;