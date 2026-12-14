import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const adminRoutes = express.Router();

adminRoutes.get(
    "/dashboard",
    authenticate,
    authorizeRoles("admin"),
    (req, res) => {
        res.json({
            message: "Welcome Admin",
            user: req.user
        });
    }
);

export default adminRoutes;