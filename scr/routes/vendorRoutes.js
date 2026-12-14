import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const vendorRoutes = express.Router();

vendorRoutes.get(
    "/dashboard",
    authenticate,
    authorizeRoles("vendor", "admin"),
    (req, res) => {
        res.json({
            message: "Welcome Vendor",
            user: req.user
        });
    }
);

export default vendorRoutes;