import {Router} from "express";
import authRoute from "./auth.route.js";
import hotelManagerRoute from "./hotel.manager.route.js";
import bookingRoute from "./booking.route.js";
import guestRoute from "./guest.route.js";
import inventory from "./inventory.route.js";
import paymentRoute from "./payment.route.js";

const router = Router();
router.use("/auth",authRoute);
router.use("/admin/hotels",hotelManagerRoute);
router.use("/bookings",bookingRoute);
router.use("/guests",guestRoute);
router.use("/payment",paymentRoute);
// router.use("/admin/inventory/rooms/:roomId",inventory);
export default router;