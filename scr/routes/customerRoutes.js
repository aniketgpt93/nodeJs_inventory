import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const customerRoutes = express.Router();

customerRoutes.get(
    "/dashboard",
    authenticate,
    authorizeRoles("customer"),
    (req, res) => {
        res.json({
            message: "Welcome Customer",
            user: req.user
        });
    }
);

export default customerRoutes;