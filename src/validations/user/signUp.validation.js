import Joi from "joi";
export const signUpSchema = Joi.object(
    {
        firstName:Joi.string()
        .trim()
        .required(),

        lastName:Joi.string()
        .trim()
        .required(),

        email:Joi.string()
        .trim()
        .email()
        .lowercase()
        .required()
        .messages({
            "string.empty":"Email is required",
            "string.email":"Please enter valid email",
            "any.required":"Email is required"
        }) ,

        password:Joi.string()
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]+$/)
        .required()
        .min(8)
        .messages({
            "string.empty":"Password required",
            "string.min":"Password must be 8 digit",
            "any.required":"Password must be required",
            "string.pattern.base":"Password must contain at least one uppercase, one lowercase, and one special character",
        }),
   }
)