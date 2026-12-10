import {booking} from "../controller/Booking/booking.controller.js";
import authentication from "../middleware/authentication.js";
import {bookingValidationSchema} from "../validations/booking/booking.validation.js";
import {validate} from "../middleware/validate.js";
import {cancelBooking} from "../controller/Booking/cancelBooking.controller.js";
import {addGuest} from "../controller/Booking/addGuest.controller.js";
import {addGuestToTheBookingSchema }  from "../validations/booking/addGuest.validation.js";
import Router from "express";
const router = Router();

router.post("/",authentication,validate(bookingValidationSchema),booking);
router.patch("/:bookingId/cancel",authentication,cancelBooking);
router.post("/:bookingId/addGuest",authentication,validate(addGuestToTheBookingSchema),addGuest);
export default router;
