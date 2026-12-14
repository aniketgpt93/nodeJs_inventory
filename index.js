import express from "express";
import cors from "cors";
import dotenv from "dotenv";


import dbConnection from "./config/dbconnection.js";
import authRoutes from "./scr/routes/authRoutes.js";
import customerRoutes from "./scr/routes/customerRoutes.js";
import vendorRoutes from "./scr/routes/vendorRoutes.js";
import adminRoutes from "./scr/routes/adminRoutes.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/vendor", vendorRoutes);
app.use("/api/admin", adminRoutes);

// Server start
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await dbConnection();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
