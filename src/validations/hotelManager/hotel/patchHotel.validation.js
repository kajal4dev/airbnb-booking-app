import Joi from "joi";

export const patchHotelSchema = Joi.object({
    city:Joi.string()
            .trim(),

    active:Joi.boolean(),
    
    photos:Joi.array()
    .items(Joi.string().trim()),

    aminities:Joi.array()
    .items(Joi.string().trim()),

    contactInfo:Joi.object({
            name:Joi.string(),
    
        completeAddress:Joi.string(),
    
        phoneNumber:Joi.number(),
    
        location:Joi.string(),
    
        email:Joi.string().email()
        }).min(1)
    })
    .min(1)
    .unknown(false);

    //min(1) means Contact information can be completely absent.
   //If contact information is present, at least one field must be provided.
