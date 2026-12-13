import Joi from "joi";

export const loginValidationSchema = Joi.object({
email : Joi.string()
.email()
.required()
.lowercase()
.trim()
.messages({
    "string.empty":"Email is required",
    "string.email":"Please enter valid email",
    "any.required":"Email is required"
}),
password : Joi.string()
.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]+$/)
.required()
.min(8)
.messages({
    "string.empty":"Password is required",
    "string.pattern.base":"Password must contain at least one uppercase, one lowercase, and one special character",
    "string.min":"Password must be 8 digit",
    "any.required":"Password is required"
})

})