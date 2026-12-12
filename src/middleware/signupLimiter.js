import { rateLimit } from "express-rate-limit";
import { StatusCodes } from "http-status-codes";

const signupLimiter = rateLimit({
    windowMs : 15*60*1000,
    limit :5,
    standardHeaders:"draft-8",
    legacyHeaders:false,
    message:{
        success:false,
        statusCode : StatusCodes.TOO_MANY_REQUESTS,
        message: "Too many signup attempt. please try after 15 min"
    }

});
export default signupLimiter;